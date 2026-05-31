import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import {
  projectFormSchema,
  type ProjectFormValues,
} from '../schemas/project.schema'
import { useCreateProject } from '../hooks/useProjects'
import { ProjectFormFields } from '../components/ProjectFormFields'

export default function CreateProjectPage() {
  const navigate = useNavigate()
  const createMutation = useCreateProject()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: '',
      description: '',
      client: '',
      type: 'FIXED',
      budget: 0,
      status: 'NEW',
      startDate: '',
      deadline: '',
    },
  })

  const onSubmit = (values: ProjectFormValues) => {
    createMutation.mutate(values, {
      onSuccess: () => navigate('/projects'),
    })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to projects
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Create Project
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
      >
        <ProjectFormFields register={register} errors={errors} />

        <div className="flex justify-end gap-2">
          <Link
            to="/projects"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-slate-200 dark:hover:bg-gray-700"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createMutation.isPending ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  )
}
