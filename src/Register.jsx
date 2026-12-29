
import { useState } from "react"

export const Register=()=>{

    const[id,setId]=useState("");
    const[name,setName]=useState("")
    const[salary,setSalary]=useState("")

    const registerEmp=()=>{

        console.log(id,name,salary);

    }

    return(
        <>
        <h5 className="fg-primary">Register Page</h5>
        <label htmlFor="id">ID</label>
        <input type="text" id="id" onChange={(e)=>setId(e.target.value)} className="form-control"></input>
        <label htmlFor="name">NAME</label>
        <input type="text" id="name" onChange={(e)=>setName(e.target.value)} className="form-control"></input>
        <label htmlFor="salary">SALARY</label>
        <input type="text" id="salary" onChange={e=>setSalary(e.target.value)} className="form-control"></input>
        <button onClick={()=>registerEmp()} className="btn-outline theme-primary">Register</button>
        
    

        </>
    )

}