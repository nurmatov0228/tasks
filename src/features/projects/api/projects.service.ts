import { mockProjects } from '../mock/projects.mock'
import type {
  CreateProjectDto,
  Project,
  UpdateProjectDto,
} from '../types/project.types'

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms))

export const projectsService = {
  getAll: async (): Promise<Project[]> => {
    await delay(400)
    return [...mockProjects]
  },

  getById: async (id: number): Promise<Project> => {
    await delay(400)
    const item = mockProjects.find((p) => p.id === id)
    if (!item) throw new Error(`Project ${id} not found`)
    return { ...item }
  },

  create: async (dto: CreateProjectDto): Promise<Project> => {
    await delay(400)
    const newItem: Project = { id: Date.now(), ...dto }
    mockProjects.push(newItem)
    return { ...newItem }
  },

  update: async (id: number, dto: UpdateProjectDto): Promise<Project> => {
    await delay(400)
    const index = mockProjects.findIndex((p) => p.id === id)
    if (index === -1) throw new Error(`Project ${id} not found`)
    mockProjects[index] = { ...mockProjects[index], ...dto }
    return { ...mockProjects[index] }
  },

  delete: async (id: number): Promise<void> => {
    await delay(400)
    const index = mockProjects.findIndex((p) => p.id === id)
    if (index === -1) throw new Error(`Project ${id} not found`)
    mockProjects.splice(index, 1)
  },
}
