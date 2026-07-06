import type { LeadStatus } from "@/types/lead"

export const STATUS_LABELS: Record<LeadStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  QUALIFIED: "Qualified",
  FOLLOW_UP: "Follow-Up",
  LOST: "Lost",
}

/** Tailwind class triplets per status, sourced from the CSS variables in src/index.css. */
export const STATUS_COLORS: Record<
  LeadStatus,
  { bg: string; text: string; border: string; rail: string; dot: string }
> = {
  NEW: {
    bg: "bg-status-new-bg",
    text: "text-status-new",
    border: "border-status-new-border",
    rail: "border-l-status-new",
    dot: "bg-status-new",
  },
  CONTACTED: {
    bg: "bg-status-contacted-bg",
    text: "text-status-contacted",
    border: "border-status-contacted-border",
    rail: "border-l-status-contacted",
    dot: "bg-status-contacted",
  },
  QUALIFIED: {
    bg: "bg-status-qualified-bg",
    text: "text-status-qualified",
    border: "border-status-qualified-border",
    rail: "border-l-status-qualified",
    dot: "bg-status-qualified",
  },
  FOLLOW_UP: {
    bg: "bg-status-follow-up-bg",
    text: "text-status-follow-up",
    border: "border-status-follow-up-border",
    rail: "border-l-status-follow-up",
    dot: "bg-status-follow-up",
  },
  LOST: {
    bg: "bg-status-lost-bg",
    text: "text-status-lost",
    border: "border-status-lost-border",
    rail: "border-l-status-lost",
    dot: "bg-status-lost",
  },
}

/** Raw hex equivalents for Recharts, which cannot consume Tailwind utility classes directly. Kept in sync with the CSS custom properties in src/index.css. */
export const STATUS_HEX: Record<LeadStatus, string> = {
  NEW: "#3049e8",
  CONTACTED: "#b8752b",
  QUALIFIED: "#1c8a5e",
  FOLLOW_UP: "#6b46e0",
  LOST: "#c4433d",
}

export const ROLE_LABELS: Record<string, string> = {
  ADMIN: "Admin",
  MANAGER: "Manager",
  SALES_REP: "Sales Rep",
  ANALYST: "Analyst",
}

/** Roles the backend authorizes for create/edit/delete/status-change mutations. */
export const WRITE_ROLES = ["ADMIN", "MANAGER"] as const

export const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 100] as const
