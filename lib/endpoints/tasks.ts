import env from "@/lib/env";

export const TASK_ENDPOINTS = {
  getAllTaskWithAllUser: `${env.BACKEND_API_URL}/Tasks/getAllTaskWithAllUser`,
  getAllTaskWithSpecificUser: `${env.BACKEND_API_URL}/Tasks/getAllTaskWithSpecificUser`,
  CreateTaskForUser:`${env.BACKEND_API_URL}tasks/CreateTaskForUser`,
  getUserTaskById:`${env.BACKEND_API_URL}tasks/getUserTaskById`,
  taskUpdate:`${env.BACKEND_API_URL}tasks/taskUpdate`,
  deleteTask:`${env.BACKEND_API_URL}tasks/deleteTask`
} as const;

export default TASK_ENDPOINTS;