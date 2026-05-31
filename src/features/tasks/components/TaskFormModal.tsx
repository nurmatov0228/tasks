import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import { taskFormSchema, type TaskFormValues } from '../schemas/task.schema'
import type { CreateTaskDto, Task } from '../types/task.types'
import { TaskFormFields } from './TaskFormFields'

type TaskFormModalProps = {
  open: boolean
  onClose: () => void
  defaultValues?: Task
  onSave: (data: CreateTaskDto) => void
  isSaving?: boolean
  title?: string
}

const emptyDefaults: TaskFormValues = {
  title: '',
  description: '',
  projectId: 1,
  assigneeId: 1,
  priority: 'MEDIUM',
  status: 'TODO',
  deadline: '',
}

function taskToFormValues(task: Task): TaskFormValues {
  return {
    title: task.title,
    description: task.description,
    projectId: task.projectId,
    assigneeId: task.assigneeId,
    priority: task.priority,
    status: task.status,
    deadline: task.deadline,
  }
}

export function TaskFormModal({
  open,
  onClose,
  defaultValues,
  onSave,
  isSaving = false,
  title,
}: TaskFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: defaultValues ? taskToFormValues(defaultValues) : emptyDefaults,
  })

  useEffect(() => {
    if (!open) return
    reset(defaultValues ? taskToFormValues(defaultValues) : emptyDefaults)
  }, [open, defaultValues, reset])

  if (!open) return null

  const modalTitle = title ?? (defaultValues ? 'Edit Task' : 'Create Task')

  const onSubmit = (values: TaskFormValues) => {
    onSave(values)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-form-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-label="Close modal"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="task-form-title"
            className="text-xl font-semibold text-slate-900 dark:text-white"
          >
            {modalTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-gray-700"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <TaskFormFields register={register} errors={errors} />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-slate-200 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
