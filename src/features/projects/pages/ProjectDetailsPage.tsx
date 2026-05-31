import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import type { CreateProjectDto } from '../types/project.types'
import { useProject, useUpdateProject } from '../hooks/useProjects'
import { ProjectFormModal } from '../components/ProjectFormModal'
import { ProjectStatusBadge } from '../components/ProjectStatusBadge'
import {
  formatBudget,
  formatProjectStatus,
  formatProjectType,
} from '../utils/format'

export default function ProjectDetailsPage() {
  const { id: idParam } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const projectId = useMemo(() => Number(idParam), [idParam])
  const { data: project, isLoading, isError } = useProject(projectId)
  const updateMutation = useUpdateProject()
  const [modalOpen, setModalOpen] = useState(false)

  const handleSave = (dto: CreateProjectDto) => {
    if (!project) return
    updateMutation.mutate(
      { id: project.id, dto },
      { onSuccess: () => setModalOpen(false) },
    )
  }

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-48 rounded bg-slate-200 dark:bg-gray-700" />
        <div className="h-40 rounded-xl bg-slate-200 dark:bg-gray-700" />
      </div>
    )
  }

  if (isError || !project) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => navigate('/projects')}
          className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          <ArrowLeft size={16} />
          Back to projects
        </button>
        <p className="text-slate-600 dark:text-slate-400">Project not found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/projects')}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to projects
        </button>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-slate-200 dark:hover:bg-gray-700"
        >
          <Pencil size={16} />
          Edit
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {project.name}
            </h1>
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              {project.client}
            </p>
          </div>
          <ProjectStatusBadge status={project.status} />
        </div>

        <p className="mt-6 text-slate-700 dark:text-slate-300">
          {project.description}
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">Type</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {formatProjectType(project.type)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">Budget</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {formatBudget(project.budget)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">Status</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {formatProjectStatus(project.status)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">
              Start date
            </dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {project.startDate}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">Deadline</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {project.deadline}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">Project ID</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {project.id}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <Link
            to={`/projects/${project.id}/edit`}
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Open full edit page
          </Link>
        </div>
      </div>

      <ProjectFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultValues={project}
        onSave={handleSave}
        isSaving={updateMutation.isPending}
      />
    </div>
  )
}
