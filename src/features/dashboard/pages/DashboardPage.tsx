import { useMemo, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  DollarSign,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { mockProjects } from '../../projects/mock/projects.mock'
import type { ProjectStatus } from '../../projects/types/project.types'
import { TaskPriorityBadge } from '../../tasks/components/TaskPriorityBadge'
import { TaskStatusBadge } from '../../tasks/components/TaskStatusBadge'
import { mockTasks } from '../../tasks/mock/tasks.mock'

const INCOME_EXPENSES_DATA = [
  { month: 'Jan', income: 18200, expenses: 7100 },
  { month: 'Feb', income: 19800, expenses: 7600 },
  { month: 'Mar', income: 21500, expenses: 7900 },
  { month: 'Apr', income: 22100, expenses: 8100 },
  { month: 'May', income: 23800, expenses: 8400 },
  { month: 'Jun', income: 24500, expenses: 8200 },
]

const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  NEW: '#3b82f6',
  IN_PROGRESS: '#eab308',
  DONE: '#22c55e',
  CANCELLED: '#ef4444',
}

const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  NEW: 'New',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
  CANCELLED: 'Cancelled',
}

const STATUSES: ProjectStatus[] = [
  'NEW',
  'IN_PROGRESS',
  'DONE',
  'CANCELLED',
]

type StatCardProps = {
  title: string
  value: string
  subtitle?: string
  trend?: 'up' | 'down'
  icon: ReactNode
}

function StatCard({ title, value, subtitle, trend, icon }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-gray-900/50">
          {icon}
        </div>
        {trend && (
          <span
            className={
              trend === 'up'
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            }
          >
            {trend === 'up' ? (
              <ArrowUp size={20} aria-hidden />
            ) : (
              <ArrowDown size={20} aria-hidden />
            )}
          </span>
        )}
      </div>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
        {value}
      </p>
      {subtitle && (
        <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()

  const activeProjectsCount = useMemo(
    () => mockProjects.filter((p) => p.status === 'IN_PROGRESS').length,
    [],
  )

  const projectsByStatus = useMemo(
    () =>
      STATUSES.map((status) => ({
        name: PROJECT_STATUS_LABELS[status],
        status,
        value: mockProjects.filter((p) => p.status === status).length,
      })).filter((entry) => entry.value > 0),
    [],
  )

  const recentTasks = useMemo(
    () => [...mockTasks].sort((a, b) => b.id - a.id).slice(0, 5),
    [],
  )

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Monthly Income"
          value="$24,500"
          subtitle="vs last month"
          trend="up"
          icon={
            <TrendingUp
              className="h-5 w-5 text-green-600 dark:text-green-400"
              aria-hidden
            />
          }
        />
        <StatCard
          title="Monthly Expenses"
          value="$8,200"
          trend="down"
          icon={
            <TrendingDown
              className="h-5 w-5 text-red-600 dark:text-red-400"
              aria-hidden
            />
          }
        />
        <StatCard
          title="Net Profit"
          value="$16,300"
          trend="up"
          icon={
            <DollarSign
              className="h-5 w-5 text-green-600 dark:text-green-400"
              aria-hidden
            />
          }
        />
        <StatCard
          title="Active Projects"
          value={String(activeProjectsCount)}
          icon={
            <Briefcase
              className="h-5 w-5 text-blue-600 dark:text-blue-400"
              aria-hidden
            />
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
            Income vs Expenses — Last 6 Months
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={INCOME_EXPENSES_DATA}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-gray-700" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value) =>
                    `$${Number(value ?? 0).toLocaleString()}`
                  }
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  name="Income"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
            Projects by Status
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectsByStatus}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {projectsByStatus.map((entry) => (
                    <Cell
                      key={entry.status}
                      fill={PROJECT_STATUS_COLORS[entry.status]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
          Recent Tasks
        </h2>
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {recentTasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => navigate(`/tasks/${task.id}`)}
                className="flex w-full flex-wrap items-center justify-between gap-3 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-gray-900/40"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-900 dark:text-white">
                    {task.title}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                    Due {task.deadline}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <TaskPriorityBadge priority={task.priority} />
                  <TaskStatusBadge status={task.status} />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
