import { DUMMY_ADMINS,registeredUsers } from "../data/dummyData";
const delay=(ms=800)=> new Promise((res)=>setTimeout(res,ms));
const BASE_URL="http://localhost:5000"
export const api={
  userRegister:async(formData)=>{
    const res= await fetch(`${BASE_URL}/api/signup`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      credentials:"include",
      body:JSON.stringify({
        firstName:formData.firstName,
        email:formData.email,
        password:formData.password
      }),
    })
    const data=await res.json()
    if(!res.ok) throw new Error(data.error)
      return data
  },
  userLogin:async(formData)=>{
    const res=await fetch(`${BASE_URL}/api/login`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      credentials:"include",
      body:JSON.stringify({
        email:formData.email,
        password:formData.password,
      }),
    })
    const data=await res.json()
    if(!res.ok) throw new Error(data.error)
      return data
  },
  adminLogin:async (formData)=>{
    const res = await fetch(`${BASE_URL}/api/admin/login`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      credentials:"include",
      body:JSON.stringify({
        adminId:formData.adminId,
        adminName:formData.adminName,
        email:formData.email,
        password:formData.password,

      }),
    })
    const data=await res.json()
    if(!res.ok) throw new Error(data.error)
      return data
  },
};
