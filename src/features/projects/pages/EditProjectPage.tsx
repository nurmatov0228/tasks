import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import {
  projectFormSchema,
  type ProjectFormValues,
} from '../schemas/project.schema'
import { useProject, useUpdateProject } from '../hooks/useProjects'
import { ProjectFormFields } from '../components/ProjectFormFields'

export default function EditProjectPage() {
  const { id: idParam } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const projectId = useMemo(() => Number(idParam), [idParam])
  const { data: project, isLoading, isError } = useProject(projectId)
  const updateMutation = useUpdateProject()

  const {
    register,
    handleSubmit,
    reset,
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

  useEffect(() => {
    if (!project) return
    reset({
      name: project.name,
      description: project.description,
      client: project.client,
      type: project.type,
      budget: project.budget,
      status: project.status,
      startDate: project.startDate,
      deadline: project.deadline,
    })
  }, [project, reset])

  const onSubmit = (values: ProjectFormValues) => {
    if (!project) return
    updateMutation.mutate(
      { id: project.id, dto: values },
      {
        onSuccess: () => navigate(`/projects/${project.id}`),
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

  if (isError || !project) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>
        <p className="text-slate-600 dark:text-slate-400">Project not found.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to={`/projects/${project.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to project
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Edit Project
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
      >
        <ProjectFormFields register={register} errors={errors} />

        <div className="flex justify-end gap-2">
          <Link
            to={`/projects/${project.id}`}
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
