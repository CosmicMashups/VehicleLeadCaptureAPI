import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  createLeadSchema,
  updateLeadSchema,
  type CreateLeadValues,
  type UpdateLeadValues,
} from "@/features/leads/leads.schema"
import { STATUS_LABELS } from "@/lib/constants"
import { LEAD_STATUSES } from "@/types/lead"

interface LeadFormProps {
  mode: "create" | "edit"
  defaultValues?: Partial<CreateLeadValues>
  onSubmit: (values: CreateLeadValues) => void
  onSubmitEdit?: (values: UpdateLeadValues) => void
  isSubmitting?: boolean
  onCancel: () => void
}

const nowLocal = () => new Date().toISOString().slice(0, 16)

const EDITABLE_FIELDS = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "vehicleOfInterest",
  "source",
] as const

export function LeadForm({
  mode,
  defaultValues,
  onSubmit,
  onSubmitEdit,
  isSubmitting,
  onCancel,
}: LeadFormProps) {
  const form = useForm<CreateLeadValues>({
    resolver: zodResolver(
      mode === "create" ? createLeadSchema : updateLeadSchema.extend({
        status: createLeadSchema.shape.status,
        dateReceived: createLeadSchema.shape.dateReceived,
      }),
    ),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      vehicleOfInterest: "",
      source: "",
      status: "NEW",
      dateReceived: nowLocal(),
      ...defaultValues,
    },
  })

  const dirtyFields = form.formState.dirtyFields

  function handleSubmit(values: CreateLeadValues) {
    if (mode === "create") {
      onSubmit(values)
    } else {
      const { firstName, lastName, email, phone, vehicleOfInterest, source } = values
      onSubmitEdit?.({ firstName, lastName, email, phone, vehicleOfInterest, source })
    }
  }

  function dirtyClass(field: (typeof EDITABLE_FIELDS)[number]) {
    return mode === "edit" && dirtyFields[field]
      ? "rounded-md border-l-2 border-l-amber-400 pl-2"
      : undefined
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem className={dirtyClass("firstName")}>
                <FormLabel>First name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem className={dirtyClass("lastName")}>
                <FormLabel>Last name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className={dirtyClass("email")}>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className={dirtyClass("phone")}>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="vehicleOfInterest"
          render={({ field }) => (
            <FormItem className={dirtyClass("vehicleOfInterest")}>
              <FormLabel>Vehicle of interest</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g. 2024 Tesla Model 3" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="source"
          render={({ field }) => (
            <FormItem className={dirtyClass("source")}>
              <FormLabel>Lead source</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g. Website, Referral, Phone" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {mode === "create" && (
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initial status</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {LEAD_STATUSES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {STATUS_LABELS[s]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dateReceived"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date received</FormLabel>
                  <FormControl>
                    <Input type="datetime-local" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving…"
              : mode === "create"
                ? "Create lead"
                : "Save changes"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
