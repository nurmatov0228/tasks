import type { Task } from '../types/task.types'

export const mockTasks: Task[] = [
  {
    id: 1,
    title: 'Design checkout wireframes',
    description:
      'Create low-fidelity wireframes for cart, shipping, and payment steps.',
    projectId: 1,
    assigneeId: 2,
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    deadline: '2026-02-15',
  },
  {
    id: 2,
    title: 'Set up React Native project scaffold',
    description:
      'Initialize monorepo structure, navigation, and shared theme tokens.',
    projectId: 2,
    assigneeId: 1,
    priority: 'URGENT',
    status: 'TODO',
    deadline: '2026-01-25',
  },
  {
    id: 3,
    title: 'Configure GitHub Actions for staging',
    description:
      'Add build, test, and deploy workflows for the staging environment.',
    projectId: 3,
    assigneeId: 3,
    priority: 'MEDIUM',
    status: 'DONE',
    deadline: '2025-11-30',
  },
  {
    id: 4,
    title: 'Implement leave request API',
    description:
      'REST endpoints for submitting, approving, and listing leave requests.',
    projectId: 4,
    assigneeId: 4,
    priority: 'HIGH',
    status: 'REVIEW',
    deadline: '2025-09-20',
  },
  {
    id: 5,
    title: 'Build campaign funnel chart component',
    description:
      'Recharts funnel with drill-down by channel and date range filter.',
    projectId: 5,
    assigneeId: 5,
    priority: 'LOW',
    status: 'CANCELLED',
    deadline: '2025-12-01',
  },
  {
    id: 6,
    title: 'OAuth2 client credentials flow',
    description:
      'Implement token exchange and refresh for partner API consumers.',
    projectId: 6,
    assigneeId: 1,
    priority: 'URGENT',
    status: 'IN_PROGRESS',
    deadline: '2026-03-01',
  },
  {
    id: 7,
    title: 'Accessibility audit on product pages',
    description:
      'Run axe-core checks and fix WCAG 2.1 AA issues on catalog templates.',
    projectId: 1,
    assigneeId: 3,
    priority: 'MEDIUM',
    status: 'TODO',
    deadline: '2026-03-10',
  },
  {
    id: 8,
    title: 'Push notification service integration',
    description:
      'Wire FCM for Android and APNs for iOS with token registration endpoint.',
    projectId: 2,
    assigneeId: 2,
    priority: 'HIGH',
    status: 'REVIEW',
    deadline: '2026-04-15',
  },
  {
    id: 9,
    title: 'Employee org chart UI',
    description:
      'Interactive tree view with search and department grouping.',
    projectId: 4,
    assigneeId: 5,
    priority: 'MEDIUM',
    status: 'IN_PROGRESS',
    deadline: '2025-08-30',
  },
  {
    id: 10,
    title: 'Rate limit policy documentation',
    description:
      'Document tier limits, headers, and error responses for partner onboarding.',
    projectId: 6,
    assigneeId: 4,
    priority: 'LOW',
    status: 'DONE',
    deadline: '2026-01-15',
  },
]
