import { mockTasks } from '../mock/tasks.mock'
import type { CreateTaskDto, Task, UpdateTaskDto } from '../types/task.types'

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms))

export const tasksService = {
  getAll: async (): Promise<Task[]> => {
    await delay(400)
    return [...mockTasks]
  },

  getById: async (id: number): Promise<Task> => {
    await delay(400)
    const item = mockTasks.find((t) => t.id === id)
    if (!item) throw new Error(`Task ${id} not found`)
    return { ...item }
  },

  getByProjectId: async (projectId: number): Promise<Task[]> => {
    await delay(400)
    return mockTasks
      .filter((t) => t.projectId === projectId)
      .map((t) => ({ ...t }))
  },

  getByAssigneeId: async (assigneeId: number): Promise<Task[]> => {
    await delay(400)
    return mockTasks
      .filter((t) => t.assigneeId === assigneeId)
      .map((t) => ({ ...t }))
  },

  create: async (dto: CreateTaskDto): Promise<Task> => {
    await delay(400)
    const newItem: Task = { id: Date.now(), ...dto }
    mockTasks.push(newItem)
    return { ...newItem }
  },

  update: async (id: number, dto: UpdateTaskDto): Promise<Task> => {
    await delay(400)
    const index = mockTasks.findIndex((t) => t.id === id)
    if (index === -1) throw new Error(`Task ${id} not found`)
    mockTasks[index] = { ...mockTasks[index], ...dto }
    return { ...mockTasks[index] }
  },

  delete: async (id: number): Promise<void> => {
    await delay(400)
    const index = mockTasks.findIndex((t) => t.id === id)
    if (index === -1) throw new Error(`Task ${id} not found`)
    mockTasks.splice(index, 1)
  },
}
