import { Pencil, Trash2 } from 'lucide-react'
import type { Project } from '../types/project.types'
import { formatBudget, formatProjectType } from '../utils/format'
import { ProjectStatusBadge } from './ProjectStatusBadge'

type ProjectCardProps = {
  project: Project
  onEdit: (project: Project) => void
  onDelete: (project: Project) => void
}

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-semibold text-slate-900 dark:text-white">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {project.client}
          </p>
        </div>
        <ProjectStatusBadge status={project.status} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-slate-500 dark:text-slate-400">Type</dt>
          <dd className="font-medium text-slate-900 dark:text-white">
            {formatProjectType(project.type)}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500 dark:text-slate-400">Budget</dt>
          <dd className="font-medium text-slate-900 dark:text-white">
            {formatBudget(project.budget)}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-slate-500 dark:text-slate-400">Deadline</dt>
          <dd className="font-medium text-slate-900 dark:text-white">
            {project.deadline}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => onEdit(project)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-slate-200 dark:hover:bg-gray-700"
          aria-label={`Edit ${project.name}`}
        >
          <Pencil size={16} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(project)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-900/20"
          aria-label={`Delete ${project.name}`}
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </article>
  )
}
