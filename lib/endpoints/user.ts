import env from "@/lib/env";

export const User_ENDPOINTS = {
  Create: `${env.BACKEND_API_URL}User/createUser`,
  Delete: `${env.BACKEND_API_URL}User/RemoveUser`,
  GetLoginUserData:`${env.BACKEND_API_URL}User/getAllUserData`,
  update:`${env.BACKEND_API_URL}User/UpdateUser`,
  getByIdUserData:`${env.BACKEND_API_URL}User/getByIdUserData/{id}`,
} as const;

export default User_ENDPOINTS;