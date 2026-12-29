import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
export const Logout=()=>{

    localStorage.removeItem("flag")
    let navigate=useNavigate();

    useEffect(()=>{
        navigate("/")
    })

}