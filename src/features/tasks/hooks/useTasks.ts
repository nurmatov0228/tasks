import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { tasksService } from '../api/tasks.service'
import type { CreateTaskDto, UpdateTaskDto } from '../types/task.types'

export const TASKS_QUERY_KEY = ['tasks'] as const

export function taskQueryKey(id: number) {
  return [...TASKS_QUERY_KEY, id] as const
}

export function tasksByProjectQueryKey(projectId: number) {
  return [...TASKS_QUERY_KEY, 'project', projectId] as const
}

export function tasksByAssigneeQueryKey(assigneeId: number) {
  return [...TASKS_QUERY_KEY, 'assignee', assigneeId] as const
}

export function useTasks() {
  return useQuery({
    queryKey: TASKS_QUERY_KEY,
    queryFn: () => tasksService.getAll(),
  })
}

export function useTask(id: number | undefined) {
  return useQuery({
    queryKey: taskQueryKey(id ?? 0),
    queryFn: () => tasksService.getById(id!),
    enabled: id !== undefined && !Number.isNaN(id),
  })
}

export function useTasksByProject(projectId: number | undefined) {
  return useQuery({
    queryKey: tasksByProjectQueryKey(projectId ?? 0),
    queryFn: () => tasksService.getByProjectId(projectId!),
    enabled: projectId !== undefined && !Number.isNaN(projectId),
  })
}

export function useTasksByAssignee(assigneeId: number | undefined) {
  return useQuery({
    queryKey: tasksByAssigneeQueryKey(assigneeId ?? 0),
    queryFn: () => tasksService.getByAssigneeId(assigneeId!),
    enabled: assigneeId !== undefined && !Number.isNaN(assigneeId),
  })
}

function invalidateTaskQueries(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY })
}

export function useCreateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateTaskDto) => tasksService.create(dto),
    onSuccess: () => {
      invalidateTaskQueries(queryClient)
      toast.success('Task created successfully')
    },
    onError: () => {
      toast.error('Failed to create task')
    },
  })
}

export function useUpdateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: UpdateTaskDto }) =>
      tasksService.update(id, dto),
    onSuccess: () => {
      invalidateTaskQueries(queryClient)
      toast.success('Task updated successfully')
    },
    onError: () => {
      toast.error('Failed to update task')
    },
  })
}

export function useDeleteTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => tasksService.delete(id),
    onSuccess: () => {
      invalidateTaskQueries(queryClient)
      toast.success('Task deleted successfully')
    },
    onError: () => {
      toast.error('Failed to delete task')
    },
  })
}
