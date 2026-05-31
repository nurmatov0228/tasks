import { createBrowserRouter, Navigate } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";
import { RequireAuth } from "../lib/auth/requireAuth";
import AdminLayout from "../components/layout/AdminLayout";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import UsersPage from "../features/dashboard/pages/users/UsersPage";
import AdminProfile from "../features/dashboard/pages/profile/AdminProfile";
import ChangePassword from "../features/dashboard/pages/profile/ChangePassword";
import FeedbacksPage from "../features/dashboard/pages/feedbacks/FeedbacksPage";
import ProjectsListPage from "../features/projects/pages/ProjectsListPage";
import CreateProjectPage from "../features/projects/pages/CreateProjectPage";
import ProjectDetailsPage from "../features/projects/pages/ProjectDetailsPage";
import EditProjectPage from "../features/projects/pages/EditProjectPage";
import TasksListPage from "../features/tasks/pages/TasksListPage";
import CreateTaskPage from "../features/tasks/pages/CreateTaskPage";
import TaskDetailsPage from "../features/tasks/pages/TaskDetailsPage";
import EditTaskPage from "../features/tasks/pages/EditTaskPage";

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/admin/dashboard" replace /> },
  { path: "/login", element: <LoginPage /> },

  {
    path: "/admin",
    element: (
      <RequireAuth>
        <AdminLayout />
      </RequireAuth>
    ),
    children: [
      { path: "dashboard", element: <DashboardPage /> },
      { path: "profile", element: <AdminProfile /> },
      { path: "change-password", element: <ChangePassword /> },
      {path: "/admin/users", element: <UsersPage />},
      { path: "/admin/feedbacks", element: <FeedbacksPage /> }, 
    ],
  },

  {
    path: "/projects",
    element: (
      <RequireAuth>
        <AdminLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <ProjectsListPage /> },
      { path: "create", element: <CreateProjectPage /> },
      { path: ":id", element: <ProjectDetailsPage /> },
      { path: ":id/edit", element: <EditProjectPage /> },
    ],
  },

  {
    path: "/tasks",
    element: (
      <RequireAuth>
        <AdminLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <TasksListPage /> },
      { path: "create", element: <CreateTaskPage /> },
      { path: ":id", element: <TaskDetailsPage /> },
      { path: ":id/edit", element: <EditTaskPage /> },
    ],
  },
]);
