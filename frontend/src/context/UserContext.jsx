import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { API_URL } from "../url";

axios.defaults.withCredentials = true;

export const UserContext=createContext({})


export default function UserContextProvider({children}){
    const [user,setUser]=useState(null)

    const getUser=async()=>{
      try{
        const res=await axios.get(`${API_URL}/api/auth/refetch`,{withCredentials:true})
        // console.log(res.data)
        setUser(res.data)
      }
      catch(err){
        console.log(err)
      }
    }

    useEffect(()=>{
      getUser()

    },[])
    
    return (<UserContext.Provider value={{user,setUser}}>
      {children}
    </UserContext.Provider>)
    }