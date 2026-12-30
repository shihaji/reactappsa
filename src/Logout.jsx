import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "./authContext"
export const Logout=()=>{

    const{logout}=useAuth();

    //localStorage.removeItem("flag")
    let navigate=useNavigate();

    useEffect(()=>{
        logout()
        navigate("/")
    })

}