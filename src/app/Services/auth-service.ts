    import { AUTH_ENDPOINTS } from "@/lib/endpoints/auth";
    import { User_ENDPOINTS} from "@/lib/endpoints/user"
import { LoginRequest, LoginResponse  } from "../../types/next-auth";
import {JWT }   from "next-auth/jwt";
import { User } from "next-auth";

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  const response = await fetch(AUTH_ENDPOINTS.LOGIN, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Login failed");
  }

  return response.json();
}


export async function createSession(token: JWT, user: any) {
  const res = await fetch("/api/auth/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, user }),
  });
  if (!res.ok) throw new Error("Failed to create session");
}


export async function logout(userId: number) {
  await fetch("/api/auth/session", { method: "DELETE" });
}

export async function register(user:FormData): Promise<User> {
  const response = await fetch(User_ENDPOINTS.Create, {
    method: "POST",
    body: user,
  });
  if(!response.ok){
    const error = await response.json().catch(() => ({}));
    throw new Error (error.message || "Registration failed");
  }
  return response.json();
}