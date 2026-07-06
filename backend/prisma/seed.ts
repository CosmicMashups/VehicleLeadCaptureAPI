import { PrismaClient, LeadStatus } from "@prisma/client";
import fs from "node:fs/promises";
import path from "node:path";

import bcrypt from "bcryptjs";
import { logger } from "../src/lib/logger";

const prisma = new PrismaClient();

const DATASET_URL =
  "https://gist.githubusercontent.com/codemk12/3691a622ba446e4e39d0e80ece702a44/raw";

interface LeadJSON {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  vehicleOfInterest: string;
  status: string;
  dateReceived: string;
  source: string;
}

const statusMap: Record<string, LeadStatus> = {
  New: LeadStatus.NEW,
  Contacted: LeadStatus.CONTACTED,
  Qualified: LeadStatus.QUALIFIED,
  "Follow-Up": LeadStatus.FOLLOW_UP,
  Lost: LeadStatus.LOST,
};

const demoUsers = [
  {
    email: "admin@vehicleleadcapture.com",
    password: "Password123!",
    role: "ADMIN" as const,
  },
  {
    email: "manager@vehicleleadcapture.com",
    password: "Password123!",
    role: "MANAGER" as const,
  },
  {
    email: "analyst@vehicleleadcapture.com",
    password: "Password123!",
    role: "ANALYST" as const,
  },
];

async function seedDemoUsers() {
  for (const user of demoUsers) {
    await prisma.user.upsert({
      where: {
        email: user.email,
      },
      update: {
        passwordHash: await bcrypt.hash(user.password, 10),
        role: user.role,
      },
      create: {
        email: user.email,
        passwordHash: await bcrypt.hash(user.password, 10),
        role: user.role,
      },
    });
  }
}

async function loadDataset(): Promise<LeadJSON[]> {
  logger.info(
    {
      url: DATASET_URL,
    },
    "Downloading dataset."
  );

  try {
    const response = await fetch(DATASET_URL);

    if (!response.ok) {
      throw new Error(
        `HTTP ${response.status} ${response.statusText}`
      );
    }

    const leads = (await response.json()) as LeadJSON[];

    logger.info(
      {
        records: leads.length,
      },
      "Remote dataset downloaded successfully."
    );

    return leads;
  } catch (error) {
    logger.warn(
      {
        error,
      },
      "Unable to download remote dataset. Falling back to local dataset."
    );

    const filePath = path.join(
      process.cwd(),
      "prisma",
      "data",
      "leads.json"
    );

    const raw = await fs.readFile(filePath, "utf8");

    const leads: LeadJSON[] = JSON.parse(raw);

    logger.info(
      {
        file: filePath,
        records: leads.length,
      },
      "Local dataset loaded successfully."
    );

    return leads;
  }
}

async function main() {
  logger.info("Starting database seed.");

  await seedDemoUsers();

  logger.info("Demo users seeded successfully.");

  const existing = await prisma.lead.count();

  if (existing > 0) {
    logger.warn(
      {
        existingLeads: existing,
      },
      "Database already contains data. Seed skipped."
    );

    return;
  }

  const leads = await loadDataset();

  const uniqueSources = [...new Set(leads.map((lead) => lead.source))];

  logger.info(
    {
      uniqueSources: uniqueSources.length,
    },
    "Discovered unique lead sources."
  );

  for (const name of uniqueSources) {
    await prisma.source.upsert({
      where: {
        name,
      },
      update: {},
      create: {
        name,
      },
    });
  }

  logger.info(
    {
      sourcesCreated: uniqueSources.length,
    },
    "Sources seeded successfully."
  );

  const sources = await prisma.source.findMany();

  const sourceLookup = new Map<string, number>(
    sources.map((source) => [source.name, source.id])
  );

  let leadCount = 0;
  let historyCount = 0;

  logger.info(
    {
      leads: leads.length,
    },
    "Beginning lead import."
  );

  await prisma.$transaction(async (tx) => {
    for (const lead of leads) {
      const sourceId = sourceLookup.get(lead.source);

      if (!sourceId) {
        throw new Error(`Source '${lead.source}' was not found.`);
      }

      const status = statusMap[lead.status];

      if (!status) {
        throw new Error(`Invalid status '${lead.status}'.`);
      }

      await tx.lead.create({
        data: {
          id: lead.id,
          firstName: lead.firstName,
          lastName: lead.lastName,
          email: lead.email,
          phone: lead.phone,
          vehicleOfInterest: lead.vehicleOfInterest,
          status,
          dateReceived: new Date(lead.dateReceived),
          sourceId,
        },
      });

      leadCount++;

      await tx.statusHistory.create({
        data: {
          leadId: lead.id,
          fromStatus: null,
          toStatus: status,
        },
      });

      historyCount++;
    }
  });

  logger.info(
    {
      leadsInserted: leadCount,
      sourcesCreated: uniqueSources.length,
      statusHistoryCreated: historyCount,
    },
    "Database seeded successfully."
  );
}

main()
  .catch(async (error) => {
    logger.error(
      {
        error,
      },
      "Database seed failed."
    );

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });