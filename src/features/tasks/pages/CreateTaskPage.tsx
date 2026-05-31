import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { TaskFormFields } from '../components/TaskFormFields'
import { useCreateTask } from '../hooks/useTasks'
import { taskFormSchema, type TaskFormValues } from '../schemas/task.schema'

export default function CreateTaskPage() {
  const navigate = useNavigate()
  const createMutation = useCreateTask()

  const {
    register,
    handleSubmit,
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

  const onSubmit = (values: TaskFormValues) => {
    createMutation.mutate(values, {
      onSuccess: () => navigate('/tasks'),
    })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to="/tasks"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to tasks
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Create Task
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
      >
        <TaskFormFields register={register} errors={errors} />

        <div className="flex justify-end gap-2">
          <Link
            to="/tasks"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-slate-200 dark:hover:bg-gray-700"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createMutation.isPending ? 'Creating...' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  )
}
