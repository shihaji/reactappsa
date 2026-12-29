
import { useState } from "react"
import { userList } from "./utils/userUtil";
import { useNavigate } from "react-router-dom";
export const Login=()=>{


    const [name,setName]=useState("");
    const [password,setPassword]=useState("");
    const [message,setMessage]=useState("");
    const navigate=useNavigate();

    const authenticate=()=>{

        let us=userList.find(u=>u.name==name && u.password==password)

        if(us){
            localStorage.setItem("flag","true")
           navigate("home") 
        }else{
            setMessage("Invalid name or password")
        }

    }

    return (
        <>
        <h5 className="fg-primary">Login Page!!!</h5>
        <h6 className="fg-danger">{message}</h6>
        Name:
        <input type="text" onChange={e=>setName(e.target.value)} className="form-control"></input>
        Password:
        <input type="password" onChange={e=>setPassword(e.target.value)} className="form-control"></input>

        <button onClick={()=>authenticate()} className="btn-solid theme-primary">Login</button>
        
        </>

    )
}