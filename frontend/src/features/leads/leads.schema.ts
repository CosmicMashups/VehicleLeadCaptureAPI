import { z } from "zod"

import { LEAD_STATUSES } from "@/types/lead"

const nameSchema = z.string().trim().min(1, "Required.").max(100)
const emailSchema = z.string().trim().email("Enter a valid email address.")
const phoneSchema = z.string().trim().min(4, "Enter a valid phone number.").max(30)
const vehicleSchema = z.string().trim().min(2, "Required.").max(100)
const statusEnum = z.enum(LEAD_STATUSES)

export const createLeadSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  vehicleOfInterest: vehicleSchema,
  source: z.string().trim().min(1, "Required."),
  status: statusEnum,
  dateReceived: z.string().min(1, "Required."),
})

export type CreateLeadValues = z.infer<typeof createLeadSchema>

export const updateLeadSchema = createLeadSchema.omit({
  status: true,
  dateReceived: true,
})

export type UpdateLeadValues = z.infer<typeof updateLeadSchema>

export const updateStatusSchema = z.object({
  status: statusEnum,
})

/** Full set the backend accepts, even though only 4 are exposed in the sort-by toolbar UI. */
export const leadSortBySchema = z.enum([
  "dateReceived",
  "firstName",
  "lastName",
  "email",
  "createdAt",
])

export type LeadSortBy = z.infer<typeof leadSortBySchema>
