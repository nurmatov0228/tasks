export function formatAssignee(assigneeId: number): string {
  return `User #${assigneeId}`
}

export function formatLabel(value: string): string {
  return value
    .split('_')
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(' ')
}
