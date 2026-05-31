export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE' | 'CANCELLED'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export interface Task {
  id: number
  title: string
  description: string
  projectId: number
  assigneeId: number
  priority: TaskPriority
  status: TaskStatus
  deadline: string
}

export type CreateTaskDto = Omit<Task, 'id'>
export type UpdateTaskDto = Partial<CreateTaskDto>
