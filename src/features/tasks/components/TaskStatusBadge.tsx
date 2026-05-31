import type { TaskStatus } from '../types/task.types'
import { formatLabel } from '../utils/format'

const statusStyles: Record<TaskStatus, string> = {
  TODO: 'bg-slate-100 text-slate-800 dark:bg-slate-700/50 dark:text-slate-300',
  IN_PROGRESS:
    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  REVIEW:
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
  DONE: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  CANCELLED: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
}

type TaskStatusBadgeProps = {
  status: TaskStatus
}

export function TaskStatusBadge({ status }: TaskStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}
    >
      {formatLabel(status)}
    </span>
  )
}
