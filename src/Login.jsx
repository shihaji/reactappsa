
import { useState } from "react"
import { userList } from "./utils/userUtil";

export const Login=({flag,na})=>{


    const [name,setName]=useState("");
    const [password,setPassword]=useState("")
    const [message,setMessage]=useState("")

    const authenticate=()=>{

        let us=userList.find(u=>u.name==name && u.password==password)

        if(us){
            na(name);
            flag(false);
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