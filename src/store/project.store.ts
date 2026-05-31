import { create } from 'zustand'

type ProjectStoreState = {
  selectedProjectId: number | null
  setSelectedProject: (id: number) => void
  clearSelectedProject: () => void
}

export const useProjectStore = create<ProjectStoreState>((set) => ({
  selectedProjectId: null,
  setSelectedProject: (id) => set({ selectedProjectId: id }),
  clearSelectedProject: () => set({ selectedProjectId: null }),
}))
