import { useEffect, useState } from "react"
import { employeeList } from "./utils/employeeUtil";
import { Employee } from "./model/employee";
import axios from "axios";

export const Update=()=>{

    const[id,setId]=useState("");
    const[name,setName]=useState("");
    const[salary,setSalary]=useState("")
    const[msg,setMsg]=useState("")
    

    useEffect(()=>{

        const findEmp=async ()=>{

           let response= await axios.get(`http://localhost:3000/findEmp/${id}`)

           setName(response.data.name);
           setSalary(response.data.salary)
        }

        findEmp()
    },[id])

    const updateEmployee=async ()=>{

        let e=new Employee(id,name,salary);

        try{

           let response= await axios.put("http://localhost:3000/update",e)

           console.log(response.data)
           setMsg("Employee updated....")


        }catch(error){
    
            console.log(error)

        }

        let i=employeeList.findIndex(e=>e.id==id);
       
        employeeList.splice(i,1,e);
        setMsg("Employee updated....")

    }

    return(
        <>
        <h5 className="fg-primary">Update Employee</h5>

        <label htmlFor="id">ID</label>
        <input type="text" id="id" className="form-control" onChange={e=>setId(e.target.value)}></input>

        {id && (<> 

        <label htmlFor="name">NAME</label>
        <input type="text" id="name" value={name} className="form-control" onChange={e=>setName(e.target.value)}/>
         
        <label htmlFor="salary">SALARY</label> 
        <input type="text" value={salary} id="salary" className="form-control" onChange={e=>setSalary(e.target.value)}/>

        <button onClick={()=>updateEmployee()}  className="btn-outline theme-primary">Update</button>


       </>)}

      <h6 className="fg-success">{msg}</h6>


        </>
    )

}