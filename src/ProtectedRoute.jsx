
import { Outlet,Navigate } from "react-router-dom"

export const ProtectedRoute=()=>{

    let status=localStorage.getItem("flag")

    return status=="true"?<Outlet/>:<Navigate to="" replace/>

}