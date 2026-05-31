import { create } from 'zustand'
import type { TaskStatus } from '../features/tasks/types/task.types'

type TaskStoreState = {
  selectedTaskId: number | null
  activeStatus: TaskStatus | 'ALL'
  setSelectedTask: (id: number) => void
  clearSelectedTask: () => void
  setActiveStatus: (status: TaskStatus | 'ALL') => void
}

export const useTaskStore = create<TaskStoreState>((set) => ({
  selectedTaskId: null,
  activeStatus: 'ALL',
  setSelectedTask: (id) => set({ selectedTaskId: id }),
  clearSelectedTask: () => set({ selectedTaskId: null }),
  setActiveStatus: (status) => set({ activeStatus: status }),
}))
