import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import type { ProjectFormValues } from '../schemas/project.schema'
import type { ProjectStatus, ProjectType } from '../types/project.types'

const projectTypes: ProjectType[] = ['FIXED', 'HOURLY', 'RETAINER']
const projectStatuses: ProjectStatus[] = [
  'NEW',
  'IN_PROGRESS',
  'DONE',
  'CANCELLED',
]

type ProjectFormFieldsProps = {
  register: UseFormRegister<ProjectFormValues>
  errors: FieldErrors<ProjectFormValues>
}

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-600 dark:bg-gray-900 dark:text-white'

const labelClass = 'mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300'

export function ProjectFormFields({ register, errors }: ProjectFormFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="name">
          Name
        </label>
        <input id="name" {...register('name')} className={inputClass} />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          {...register('description')}
          className={inputClass}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="client">
          Client
        </label>
        <input id="client" {...register('client')} className={inputClass} />
        {errors.client && (
          <p className="mt-1 text-sm text-red-500">{errors.client.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="type">
          Type
        </label>
        <select id="type" {...register('type')} className={inputClass}>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.type && (
          <p className="mt-1 text-sm text-red-500">{errors.type.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="budget">
          Budget
        </label>
        <input
          id="budget"
          type="number"
          min={0}
          step={1}
          {...register('budget', { valueAsNumber: true })}
          className={inputClass}
        />
        {errors.budget && (
          <p className="mt-1 text-sm text-red-500">{errors.budget.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="status">
          Status
        </label>
        <select id="status" {...register('status')} className={inputClass}>
          {projectStatuses.map((status) => (
            <option key={status} value={status}>
              {status.replace('_', ' ')}
            </option>
          ))}
        </select>
        {errors.status && (
          <p className="mt-1 text-sm text-red-500">{errors.status.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="startDate">
          Start date
        </label>
        <input
          id="startDate"
          type="date"
          {...register('startDate')}
          className={inputClass}
        />
        {errors.startDate && (
          <p className="mt-1 text-sm text-red-500">
            {errors.startDate.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="deadline">
          Deadline
        </label>
        <input
          id="deadline"
          type="date"
          {...register('deadline')}
          className={inputClass}
        />
        {errors.deadline && (
          <p className="mt-1 text-sm text-red-500">{errors.deadline.message}</p>
        )}
      </div>
    </div>
  )
}
