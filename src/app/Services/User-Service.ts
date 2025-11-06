import User_ENDPOINTS from "@/lib/endpoints/user";
import { User } from "next-auth";



export async function getUSerData(): Promise<User>{
    try {
    const response = await fetch(User_ENDPOINTS.GetLoginUserData, {
        method: "GET",
        headers: {"Content-Type": "application/json",}, 
      })
      if (!response.ok) {
        throw new Error(`Failed to fetch user data: ${response.status} ${response.statusText}`);
      }
      const userData: User = await response.json();
      return userData;
    } catch (error) {
      console.error("Error fetching user data:", error);
      throw error; 
    };
}

export async function GetUserDataByid(id:number): Promise<any> {
  try{
    const response = await fetch(User_ENDPOINTS.getByIdUserData,{
      method:"GET",
      headers:{"Content-Type": "application/json"}
    })
    if(!response.ok)
    {
      throw new Error(`Failed to fetch user data: ${response.status} ${response.statusText}`);
    }
    const userData = await response.json()
  }
  catch(err){
    console.error("error",err)
    throw err
  }
}

export async function UpdateUserDate(Formdata:FormData): Promise<any> {
  try{
    const response  = await fetch(User_ENDPOINTS.update,{
      method:"POST",
      body: Formdata,
    });
    if(!response.ok)
           throw Error("Error occur update user Data");
     const UserDataresponse = await response.json();     
  }
  catch(err)
  {
    console.error("error",err);
    throw err;
  }
}

export async function deleteUserdata(id:number): Promise<any> {
  try{
    const response = await fetch(User_ENDPOINTS.Delete+`/${id}`,{
      method:"DELETE",
    })
    if(!response.ok)
          throw Error("Error occur on delete user ")
  } 
  catch(err)
  {
    console.error("error occur on delete User")
    throw err
  }
}