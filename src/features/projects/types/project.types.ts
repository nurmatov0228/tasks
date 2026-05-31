export type ProjectStatus = 'NEW' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED'
export type ProjectType = 'FIXED' | 'HOURLY' | 'RETAINER'

export interface Project {
  id: number
  name: string
  description: string
  client: string
  type: ProjectType
  budget: number
  status: ProjectStatus
  startDate: string
  deadline: string
}

export type CreateProjectDto = Omit<Project, 'id'>
export type UpdateProjectDto = Partial<CreateProjectDto>
