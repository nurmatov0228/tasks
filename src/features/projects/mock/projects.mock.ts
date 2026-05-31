import type { Project } from '../types/project.types'

export const mockProjects: Project[] = [
  {
    id: 1,
    name: 'E-commerce Platform Redesign',
    description:
      'Full UI/UX overhaul and checkout flow optimization for a mid-size retail brand.',
    client: 'Nova Retail Group',
    type: 'FIXED',
    budget: 45000,
    status: 'IN_PROGRESS',
    startDate: '2025-11-01',
    deadline: '2026-03-15',
  },
  {
    id: 2,
    name: 'Mobile Banking App MVP',
    description:
      'Cross-platform mobile app with account overview, transfers, and push notifications.',
    client: 'Silk Finance',
    type: 'HOURLY',
    budget: 120000,
    status: 'NEW',
    startDate: '2026-01-10',
    deadline: '2026-08-30',
  },
  {
    id: 3,
    name: 'DevOps & CI/CD Pipeline',
    description:
      'Kubernetes migration, GitHub Actions workflows, and observability stack setup.',
    client: 'CloudPeak Systems',
    type: 'RETAINER',
    budget: 8000,
    status: 'DONE',
    startDate: '2025-06-01',
    deadline: '2025-12-31',
  },
  {
    id: 4,
    name: 'Internal HR Portal',
    description:
      'Employee self-service portal with leave requests, org chart, and document uploads.',
    client: 'Atlas Manufacturing',
    type: 'FIXED',
    budget: 32000,
    status: 'DONE',
    startDate: '2025-03-15',
    deadline: '2025-10-01',
  },
  {
    id: 5,
    name: 'Marketing Analytics Dashboard',
    description:
      'Real-time campaign metrics, funnel visualization, and CSV export for marketing team.',
    client: 'BrightWave Media',
    type: 'HOURLY',
    budget: 56000,
    status: 'CANCELLED',
    startDate: '2025-09-01',
    deadline: '2026-01-20',
  },
  {
    id: 6,
    name: 'API Gateway & Rate Limiting',
    description:
      'Centralized API gateway with OAuth2, rate limits, and request logging for partner integrations.',
    client: 'DataBridge Inc.',
    type: 'RETAINER',
    budget: 15000,
    status: 'IN_PROGRESS',
    startDate: '2025-12-01',
    deadline: '2026-06-30',
  },
]
