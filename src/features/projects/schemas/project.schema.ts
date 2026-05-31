import { z } from 'zod'

export const projectFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  client: z.string().min(1, 'Client is required'),
  type: z.enum(['FIXED', 'HOURLY', 'RETAINER']),
  budget: z.number().positive('Budget must be greater than 0'),
  status: z.enum(['NEW', 'IN_PROGRESS', 'DONE', 'CANCELLED']),
  startDate: z.string().min(1, 'Start date is required'),
  deadline: z.string().min(1, 'Deadline is required'),
})

export type ProjectFormValues = z.infer<typeof projectFormSchema>
