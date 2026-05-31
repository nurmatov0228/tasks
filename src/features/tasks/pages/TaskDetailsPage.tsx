import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { ArrowLeft, Pencil } from 'lucide-react'
import { useAuthStore } from '../../../store/auth.store'
import { useProjects } from '../../projects/hooks/useProjects'
import { tasksService } from '../api/tasks.service'
import { TaskFormModal } from '../components/TaskFormModal'
import { TaskPriorityBadge } from '../components/TaskPriorityBadge'
import { TaskStatusBadge } from '../components/TaskStatusBadge'
import {
  TASKS_QUERY_KEY,
  taskQueryKey,
  useTask,
  useUpdateTask,
} from '../hooks/useTasks'
import type { CreateTaskDto, TaskStatus } from '../types/task.types'
import { formatAssignee, formatLabel } from '../utils/format'

const ALL_STATUSES: TaskStatus[] = [
  'TODO',
  'IN_PROGRESS',
  'REVIEW',
  'DONE',
  'CANCELLED',
]

const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  REVIEW: 'Review',
  DONE: 'Done',
  CANCELLED: 'Cancelled',
}

export default function TaskDetailsPage() {
  const { id: idParam } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const taskId = useMemo(() => Number(idParam), [idParam])
  const { data: task, isLoading, isError } = useTask(taskId)
  const { data: projects = [] } = useProjects()
  const updateMutation = useUpdateTask()
  const [modalOpen, setModalOpen] = useState(false)
  const [statusUpdating, setStatusUpdating] = useState(false)

  const role = useAuthStore((s) => s.role)
  const setRole = useAuthStore((s) => s.setRole)

  const projectName = useMemo(() => {
    if (!task) return ''
    return (
      projects.find((p) => p.id === task.projectId)?.name ??
      `Project #${task.projectId}`
    )
  }, [task, projects])

  const handleSave = (dto: CreateTaskDto) => {
    if (!task) return
    updateMutation.mutate(
      { id: task.id, dto },
      { onSuccess: () => setModalOpen(false) },
    )
  }

  const handleStatusChange = async (newStatus: TaskStatus) => {
    if (!task || task.status === newStatus) return
    setStatusUpdating(true)
    try {
      await tasksService.update(task.id, { status: newStatus })
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: taskQueryKey(task.id) }),
        queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY }),
      ])
      toast.success('Task status updated successfully')
    } catch {
      toast.error('Failed to update task status')
    } finally {
      setStatusUpdating(false)
    }
  }

  const employeeTransition = useMemo(() => {
    if (!task) return null
    if (task.status === 'TODO') {
      return { label: 'Start Task', nextStatus: 'IN_PROGRESS' as const }
    }
    if (task.status === 'IN_PROGRESS') {
      return { label: 'Send to Review', nextStatus: 'REVIEW' as const }
    }
    return null
  }, [task])

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-48 rounded bg-slate-200 dark:bg-gray-700" />
        <div className="h-40 rounded-xl bg-slate-200 dark:bg-gray-700" />
      </div>
    )
  }

  if (isError || !task) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => navigate('/tasks')}
          className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          <ArrowLeft size={16} />
          Back to tasks
        </button>
        <p className="text-slate-600 dark:text-slate-400">Task not found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/tasks')}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to tasks
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 text-xs dark:border-gray-600 dark:bg-gray-800">
            <span className="px-2 text-slate-500 dark:text-slate-400">
              View as:
            </span>
            <button
              type="button"
              onClick={() => setRole('EMPLOYEE')}
              className={`rounded-md px-2 py-1 font-medium transition ${
                role === 'EMPLOYEE'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-gray-700'
              }`}
            >
              Employee
            </button>
            <button
              type="button"
              onClick={() => setRole('FOUNDER')}
              className={`rounded-md px-2 py-1 font-medium transition ${
                role === 'FOUNDER'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-gray-700'
              }`}
            >
              Founder
            </button>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-slate-200 dark:hover:bg-gray-700"
          >
            <Pencil size={16} />
            Edit
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {task.title}
            </h1>
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              {projectName}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <TaskPriorityBadge priority={task.priority} />
            <TaskStatusBadge status={task.status} />
          </div>
        </div>

        <p className="mt-6 text-slate-700 dark:text-slate-300">
          {task.description}
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">
              Project
            </dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              <Link
                to={`/projects/${task.projectId}`}
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                {projectName}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">
              Assignee
            </dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {formatAssignee(task.assigneeId)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">
              Priority
            </dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {formatLabel(task.priority)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">Status</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {formatLabel(task.status)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">
              Deadline
            </dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {task.deadline}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500 dark:text-slate-400">Task ID</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">
              {task.id}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <Link
            to={`/tasks/${task.id}/edit`}
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Open full edit page
          </Link>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Change Status
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {role === 'EMPLOYEE'
            ? 'Move this task through your workflow steps.'
            : 'Set any status for this task.'}
        </p>

        {role === 'EMPLOYEE' && (
          <div className="mt-4">
            {employeeTransition ? (
              <button
                type="button"
                disabled={statusUpdating}
                onClick={() =>
                  handleStatusChange(employeeTransition.nextStatus)
                }
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {statusUpdating ? 'Updating...' : employeeTransition.label}
              </button>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No status actions available for the current state.
              </p>
            )}
          </div>
        )}

        {role === 'FOUNDER' && (
          <div className="mt-4 flex flex-wrap gap-2">
            {ALL_STATUSES.map((status) => {
              const isCurrent = task.status === status
              return (
                <button
                  key={status}
                  type="button"
                  disabled={isCurrent || statusUpdating}
                  onClick={() => handleStatusChange(status)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isCurrent
                      ? 'cursor-default bg-blue-600 text-white ring-2 ring-blue-300 dark:ring-blue-500'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-900 dark:text-slate-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {STATUS_LABELS[status]}
                </button>
              )
            })}
          </div>
        )}
      </section>

      <TaskFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultValues={task}
        onSave={handleSave}
        isSaving={updateMutation.isPending}
      />
    </div>
  )
}
