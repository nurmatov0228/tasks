import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { mockProjects } from '../../projects/mock/projects.mock'
import type { TaskFormValues } from '../schemas/task.schema'
import type { TaskPriority, TaskStatus } from '../types/task.types'

const taskPriorities: TaskPriority[] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']
const taskStatuses: TaskStatus[] = [
  'TODO',
  'IN_PROGRESS',
  'REVIEW',
  'DONE',
  'CANCELLED',
]

type TaskFormFieldsProps = {
  register: UseFormRegister<TaskFormValues>
  errors: FieldErrors<TaskFormValues>
}

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-600 dark:bg-gray-900 dark:text-white'

const labelClass =
  'mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300'

export function TaskFormFields({ register, errors }: TaskFormFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="title">
          Title
        </label>
        <input id="title" {...register('title')} className={inputClass} />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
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

      <div>
        <label className={labelClass} htmlFor="projectId">
          Project
        </label>
        <select
          id="projectId"
          {...register('projectId', { valueAsNumber: true })}
          className={inputClass}
        >
          {mockProjects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
        {errors.projectId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.projectId.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="assigneeId">
          Assignee ID
        </label>
        <input
          id="assigneeId"
          type="number"
          min={1}
          step={1}
          {...register('assigneeId', { valueAsNumber: true })}
          className={inputClass}
        />
        {errors.assigneeId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.assigneeId.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="priority">
          Priority
        </label>
        <select id="priority" {...register('priority')} className={inputClass}>
          {taskPriorities.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
        {errors.priority && (
          <p className="mt-1 text-sm text-red-500">{errors.priority.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="status">
          Status
        </label>
        <select id="status" {...register('status')} className={inputClass}>
          {taskStatuses.map((status) => (
            <option key={status} value={status}>
              {status.replace('_', ' ')}
            </option>
          ))}
        </select>
        {errors.status && (
          <p className="mt-1 text-sm text-red-500">{errors.status.message}</p>
        )}
      </div>

      <div className="sm:col-span-2">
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
