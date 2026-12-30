
import { Outlet,Navigate } from "react-router-dom"

import { useAuth } from "./authContext"

export const ProtectedRoute=()=>{


    const{isAuthenticated}=useAuth()

    //let status=localStorage.getItem("flag")

    return isAuthenticated?<Outlet/>:<Navigate to="" replace/>

}