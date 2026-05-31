import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { mockProjects } from '../../projects/mock/projects.mock'
import { tasksService } from '../api/tasks.service'
import { TaskPriorityBadge } from '../components/TaskPriorityBadge'
import { TASKS_QUERY_KEY, useTasks } from '../hooks/useTasks'
import type { Task, TaskStatus } from '../types/task.types'

const currentUserId = 1

const BOARD_STATUSES = ['TODO', 'IN_PROGRESS', 'REVIEW'] as const
type BoardStatus = (typeof BOARD_STATUSES)[number]

const COLUMN_CONFIG: Record<
  BoardStatus,
  { label: string; dotClass: string }
> = {
  TODO: { label: 'To Do', dotClass: 'bg-slate-400' },
  IN_PROGRESS: { label: 'In Progress', dotClass: 'bg-blue-500' },
  REVIEW: { label: 'Review', dotClass: 'bg-yellow-500' },
}

const NEXT_STATUS: Partial<Record<BoardStatus, TaskStatus>> = {
  TODO: 'IN_PROGRESS',
  IN_PROGRESS: 'REVIEW',
}

const TRANSITION_LABEL: Partial<Record<BoardStatus, string>> = {
  TODO: 'Start',
  IN_PROGRESS: 'Review',
}

function formatDeadline(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function getProjectName(projectId: number): string {
  return (
    mockProjects.find((p) => p.id === projectId)?.name ?? `Project #${projectId}`
  )
}

export default function MyTasksPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: tasks = [], isLoading } = useTasks()
  const [updatingId, setUpdatingId] = useState<number | null>(null)

  const myBoardTasks = useMemo(
    () =>
      tasks.filter(
        (task) =>
          task.assigneeId === currentUserId &&
          BOARD_STATUSES.includes(task.status as BoardStatus),
      ),
    [tasks],
  )

  const tasksByStatus = useMemo(() => {
    const grouped: Record<BoardStatus, Task[]> = {
      TODO: [],
      IN_PROGRESS: [],
      REVIEW: [],
    }
    for (const task of myBoardTasks) {
      const status = task.status as BoardStatus
      if (BOARD_STATUSES.includes(status)) {
        grouped[status].push(task)
      }
    }
    return grouped
  }, [myBoardTasks])

  const handleTransition = async (task: Task, newStatus: TaskStatus) => {
    setUpdatingId(task.id)
    try {
      await tasksService.update(task.id, { status: newStatus })
      await queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY })
      toast.success('Task updated successfully')
    } catch {
      toast.error('Failed to update task')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          My Tasks
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Kanban board for your active work (User #{currentUserId})
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {BOARD_STATUSES.map((status) => (
            <div
              key={status}
              className="animate-pulse rounded-2xl bg-gray-50 p-4 dark:bg-gray-800/50"
            >
              <div className="mb-4 h-6 w-32 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="space-y-3">
                <div className="h-28 rounded-2xl bg-white dark:bg-gray-800" />
                <div className="h-28 rounded-2xl bg-white dark:bg-gray-800" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BOARD_STATUSES.map((status) => {
            const columnTasks = tasksByStatus[status]
            const { label, dotClass } = COLUMN_CONFIG[status]
            const nextStatus = NEXT_STATUS[status]
            const transitionLabel = TRANSITION_LABEL[status]

            return (
              <section
                key={status}
                className="flex flex-col rounded-2xl bg-gray-50 p-4 dark:bg-gray-800/50"
              >
                <header className="mb-4 flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass}`}
                    aria-hidden
                  />
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {label}
                  </h2>
                  <span className="ml-auto inline-flex min-w-[1.5rem] items-center justify-center rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 shadow-sm dark:bg-gray-700 dark:text-slate-300">
                    {columnTasks.length}
                  </span>
                </header>

                <div className="flex flex-1 flex-col gap-3">
                  {columnTasks.length === 0 && (
                    <p className="rounded-2xl border border-dashed border-gray-200 bg-white/60 px-4 py-8 text-center text-sm text-slate-400 dark:border-gray-600 dark:bg-gray-900/30 dark:text-slate-500">
                      No tasks
                    </p>
                  )}

                  {columnTasks.map((task) => (
                    <article
                      key={task.id}
                      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                    >
                      <button
                        type="button"
                        onClick={() => navigate(`/tasks/${task.id}`)}
                        className="w-full text-left"
                      >
                        <h3 className="font-bold text-slate-900 dark:text-white">
                          {task.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                          {getProjectName(task.projectId)}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <TaskPriorityBadge priority={task.priority} />
                          <time
                            dateTime={task.deadline}
                            className="text-xs text-slate-500 dark:text-slate-400"
                          >
                            {formatDeadline(task.deadline)}
                          </time>
                        </div>
                      </button>

                      {nextStatus && transitionLabel && (
                        <button
                          type="button"
                          disabled={updatingId === task.id}
                          onClick={() => handleTransition(task, nextStatus)}
                          className="mt-3 w-full rounded-xl bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingId === task.id ? 'Updating...' : transitionLabel}
                        </button>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
