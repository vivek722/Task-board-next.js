import env from "@/lib/env";

export const AUTH_ENDPOINTS = {
  LOGIN: `${env.BACKEND_API_URL}Auth/login`,
  REGISTER: `${env.BACKEND_API_URL}Auth/register`,
  PROFILE: `${env.BACKEND_API_URL}Auth/profile`,
  LOGOUT: `${env.BACKEND_API_URL}Auth/LOGOUT`,
} as const;

export default AUTH_ENDPOINTS;