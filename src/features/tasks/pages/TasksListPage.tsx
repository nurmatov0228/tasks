import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckSquare, Pencil, Plus, Trash2 } from 'lucide-react'
import { useProjects } from '../../projects/hooks/useProjects'
import { TaskFormModal } from '../components/TaskFormModal'
import { TaskPriorityBadge } from '../components/TaskPriorityBadge'
import { TaskStatusBadge } from '../components/TaskStatusBadge'
import {
  useCreateTask,
  useDeleteTask,
  useTasks,
  useUpdateTask,
} from '../hooks/useTasks'
import { useTaskStore } from '../../../store/task.store'
import type { CreateTaskDto, Task, TaskPriority, TaskStatus } from '../types/task.types'
import { formatAssignee } from '../utils/format'

type StatusFilter = TaskStatus | 'ALL'
type PriorityFilter = TaskPriority | 'ALL'

function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 3 }).map((_, i) => (
        <tr
          key={i}
          className="animate-pulse border-t border-slate-200 dark:border-gray-700"
        >
          {Array.from({ length: 7 }).map((__, j) => (
            <td key={j} className="px-4 py-3">
              <div className="h-4 rounded bg-slate-200 dark:bg-gray-700" />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

export default function TasksListPage() {
  const { data: tasks = [], isLoading } = useTasks()
  const { data: projects = [] } = useProjects()
  const createMutation = useCreateTask()
  const updateMutation = useUpdateTask()
  const deleteMutation = useDeleteTask()

  const activeStatus = useTaskStore((s) => s.activeStatus)
  const setActiveStatus = useTaskStore((s) => s.setActiveStatus)

  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('ALL')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | undefined>()

  const projectNameById = useMemo(() => {
    const map = new Map<number, string>()
    for (const project of projects) {
      map.set(project.id, project.name)
    }
    return map
  }, [projects])

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesSearch =
        !query || task.title.toLowerCase().includes(query)
      const matchesStatus =
        activeStatus === 'ALL' || task.status === activeStatus
      const matchesPriority =
        priorityFilter === 'ALL' || task.priority === priorityFilter
      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [tasks, search, activeStatus, priorityFilter])

  const openCreateModal = () => {
    setEditingTask(undefined)
    setModalOpen(true)
  }

  const openEditModal = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTask(undefined)
  }

  const handleSave = (dto: CreateTaskDto) => {
    if (editingTask) {
      updateMutation.mutate(
        { id: editingTask.id, dto },
        { onSuccess: () => closeModal() },
      )
    } else {
      createMutation.mutate(dto, { onSuccess: () => closeModal() })
    }
  }

  const handleDelete = (task: Task) => {
    if (!window.confirm(`Delete task "${task.title}"?`)) return
    deleteMutation.mutate(task.id)
  }

  const isSaving = createMutation.isPending || updateMutation.isPending

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CheckSquare className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Tasks
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-[220px] flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        />
        <select
          value={activeStatus}
          onChange={(e) =>
            setActiveStatus(e.target.value as StatusFilter)
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          <option value="ALL">All statuses</option>
          <option value="TODO">Todo</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="REVIEW">Review</option>
          <option value="DONE">Done</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) =>
            setPriorityFilter(e.target.value as PriorityFilter)
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          <option value="ALL">All priorities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="URGENT">Urgent</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600 dark:bg-gray-900/50 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Project</th>
              <th className="px-4 py-3 font-medium">Assignee</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Deadline</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <TableSkeleton />}
            {!isLoading && filteredTasks.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-slate-500 dark:text-slate-400"
                >
                  No tasks found.
                </td>
              </tr>
            )}
            {!isLoading &&
              filteredTasks.map((task) => (
                <tr
                  key={task.id}
                  className="border-t border-slate-200 dark:border-gray-700"
                >
                  <td className="px-4 py-3">
                    <Link
                      to={`/tasks/${task.id}`}
                      className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {task.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {projectNameById.get(task.projectId) ??
                      `Project #${task.projectId}`}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {formatAssignee(task.assigneeId)}
                  </td>
                  <td className="px-4 py-3">
                    <TaskPriorityBadge priority={task.priority} />
                  </td>
                  <td className="px-4 py-3">
                    <TaskStatusBadge status={task.status} />
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {task.deadline}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(task)}
                        className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-gray-700"
                        aria-label={`Edit ${task.title}`}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(task)}
                        disabled={deleteMutation.isPending}
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-900/20"
                        aria-label={`Delete ${task.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <TaskFormModal
        open={modalOpen}
        onClose={closeModal}
        defaultValues={editingTask}
        onSave={handleSave}
        isSaving={isSaving}
      />
    </div>
  )
}
