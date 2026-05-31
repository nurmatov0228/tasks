import type { Task } from '../types/task.types'
import { formatAssignee } from '../utils/format'
import { TaskPriorityBadge } from './TaskPriorityBadge'
import { TaskStatusBadge } from './TaskStatusBadge'

type TaskCardProps = {
  task: Task
  onClick: (task: Task) => void
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(task)}
      className="w-full rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-600"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          {task.title}
        </h3>
        <div className="flex flex-wrap gap-2">
          <TaskPriorityBadge priority={task.priority} />
          <TaskStatusBadge status={task.status} />
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-slate-500 dark:text-slate-400">Assignee</dt>
          <dd className="font-medium text-slate-900 dark:text-white">
            {formatAssignee(task.assigneeId)}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500 dark:text-slate-400">Deadline</dt>
          <dd className="font-medium text-slate-900 dark:text-white">
            {task.deadline}
          </dd>
        </div>
      </dl>
    </button>
  )
}
