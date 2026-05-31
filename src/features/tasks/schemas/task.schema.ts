import { z } from 'zod'

export const taskFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  projectId: z.number().int().positive('Project is required'),
  assigneeId: z.number().int().positive('Assignee is required'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
  status: z.enum(['TODO', 'IN_PROGRESS', 'REVIEW', 'DONE', 'CANCELLED']),
  deadline: z.string().min(1, 'Deadline is required'),
})

export type TaskFormValues = z.infer<typeof taskFormSchema>
