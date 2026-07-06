import app from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { prisma } from "./lib/prisma";

const server = app.listen(env.PORT, () => {
  logger.info({ port: env.PORT }, "Server running.");
});

async function shutdown(signal: string) {
  logger.info({ signal }, "Graceful shutdown initiated.");

  server.close(async () => {
    try {
      await prisma.$disconnect();

      if (typeof logger.flush === "function") {
        logger.flush();
      }

      logger.info("Shutdown complete.");
      process.exit(0);
    } catch (error) {
      logger.error({ error }, "Shutdown failed.");
      process.exit(1);
    }
  });
}

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});