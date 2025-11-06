import "next-auth";
import "next-auth/jwt";

declare module "next-auth"{
  interface User {
    name: string;
    email: string;
    passWord?: string;
    ProfilePic?: File;
    role: string;
  }
  export interface Task{
    Title?:string;
    Description:string;
    Status:string;
    Priority:string;
    AssigneeId:number;
    CreatorId:number;
  }
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: string;
  }
}

export interface LoginRequest {
  username: string;
  password: string;
}

  export interface LoginResponse {
    id: number;
    username: string;
    email: string;
    role: string;
    token: string; 
  }
  export interface TaskData {
    id: string;
    title: string;
    description: string;
    status: 'Todo' | 'In Progress' | 'Done';
    assignee: string; 
    creator:string;
    priority: 'Low' | 'Medium' | 'High';
    createdAt: string;
  }