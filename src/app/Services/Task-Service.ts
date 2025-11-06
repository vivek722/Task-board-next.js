import {TASK_ENDPOINTS} from "@/lib/endpoints/tasks"
import {Task} from "next-auth"

export async function getAllTaskWithAllUser() : Promise<any>{
try{
    const response = await fetch(TASK_ENDPOINTS.getAllTaskWithAllUser,{
        method:"GET",
        headers: {"Content-Type": "application/json",}, 
    })
    if(!response.ok)
        throw Error("error occur on calling this getAllTaskWithAllUser API")
    const TaskData = await response.json();
    return TaskData
}    
catch(err){
    console.error("Error occur",err)
    throw err
}
}

export async function getAllTaskWithSpecificUser(id:number): Promise<any> {
    try{
        const response = await fetch(TASK_ENDPOINTS.getAllTaskWithSpecificUser+`/${id}`,{
            method:"GET",
            headers: {"Content-Type": "application/json",}, 
        })
        if(!response.ok)
            throw Error("error occur on calling this getAllTaskWithAllUser API")
        const TaskData = await response.json();
        return TaskData
    }    
    catch(err){
        console.error("Error occur",err)
        throw err
    }
}
export async function CreateTaskForUser(FormData:FormData): Promise<any> {
    try{
        const response = await fetch(TASK_ENDPOINTS.CreateTaskForUser,{
            method:"GET",
            headers: {"Content-Type": "application/json",}, 
            body:FormData
        })
        if(!response.ok)
            throw Error("error occur on calling this getAllTaskWithAllUser API")
        const TaskData = await response.json();
        return TaskData
    }    
    catch(err){
        console.error("Error occur",err)
        throw err
    }
}
export async function getUserTaskById(id:Task): Promise<any> {
    try{
        const response = await fetch(TASK_ENDPOINTS.getUserTaskById+`/${id}`,{
            method:"GET",
            headers: {"Content-Type": "application/json",}, 
        })
        if(!response.ok)
            throw Error("error occur on calling this getAllTaskWithAllUser API")
        const TaskData = await response.json();
        return TaskData
    }    
    catch(err){
        console.error("Error occur",err)
        throw err
    }
}
export async function taskUpdate(fromdata:FormData): Promise<any> {
    try{
        const response = await fetch(TASK_ENDPOINTS.taskUpdate,{
            method:"GET",
            headers: {"Content-Type": "application/json",}, 
            body:fromdata
        })
        if(!response.ok)
            throw Error("error occur on calling this getAllTaskWithAllUser API")
        const TaskData = await response.json();
        return TaskData
    }    
    catch(err){
        console.error("Error occur",err)
        throw err
    }
}

export async function deleteTask(id:Task): Promise<any> {
    try{
        const response = await fetch(TASK_ENDPOINTS.deleteTask+`/${id}`,{
            method:"DELETE",
            headers: {"Content-Type": "application/json",}, 
        })
        if(!response.ok)
            throw Error("error occur on calling this getAllTaskWithAllUser API")
        const TaskData = await response.json();
        return TaskData
    }    
    catch(err){
        console.error("Error occur",err)
        throw err
    }
}