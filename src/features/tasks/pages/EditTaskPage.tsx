import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { TaskFormFields } from '../components/TaskFormFields'
import { useTask, useUpdateTask } from '../hooks/useTasks'
import { taskFormSchema, type TaskFormValues } from '../schemas/task.schema'

export default function EditTaskPage() {
  const { id: idParam } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const taskId = useMemo(() => Number(idParam), [idParam])
  const { data: task, isLoading, isError } = useTask(taskId)
  const updateMutation = useUpdateTask()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: '',
      description: '',
      projectId: 1,
      assigneeId: 1,
      priority: 'MEDIUM',
      status: 'TODO',
      deadline: '',
    },
  })

  useEffect(() => {
    if (!task) return
    reset({
      title: task.title,
      description: task.description,
      projectId: task.projectId,
      assigneeId: task.assigneeId,
      priority: task.priority,
      status: task.status,
      deadline: task.deadline,
    })
  }, [task, reset])

  const onSubmit = (values: TaskFormValues) => {
    if (!task) return
    updateMutation.mutate(
      { id: task.id, dto: values },
      {
        onSuccess: () => navigate(`/tasks/${task.id}`),
      },
    )
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl animate-pulse space-y-4">
        <div className="h-6 w-32 rounded bg-slate-200 dark:bg-gray-700" />
        <div className="h-96 rounded-xl bg-slate-200 dark:bg-gray-700" />
      </div>
    )
  }

  if (isError || !task) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Link
          to="/tasks"
          className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          <ArrowLeft size={16} />
          Back to tasks
        </Link>
        <p className="text-slate-600 dark:text-slate-400">Task not found.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to={`/tasks/${task.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to task
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Edit Task
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
      >
        <TaskFormFields register={register} errors={errors} />

        <div className="flex justify-end gap-2">
          <Link
            to={`/tasks/${task.id}`}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-slate-200 dark:hover:bg-gray-700"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
