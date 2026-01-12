import commonAPI from "./CommonApi";
import { serverURL } from "./ServerUrl";

// add job
export const addJobAPI=async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/jobs`,reqBody)
}

// get all jobs
export const getAllJobAPI=async()=>{
    return await commonAPI("GET",`${serverURL}/jobs`)
}

// delete job
export const deleteAJobAPI=async(id)=>{
    return await commonAPI("DELETE",`${serverURL}/jobs/${id}`)
}

// get a particular product
export const getAJobAPI=async(id)=>{
    return await commonAPI("GET",`${serverURL}/jobs/${id}`)
}


// update job
export const editJobAPI=async(id,reqBody)=>{
    return await commonAPI("PUT",`${serverURL}/jobs/${id}`,reqBody)
}
