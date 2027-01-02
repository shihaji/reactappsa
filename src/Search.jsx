
import { useRef } from "react"
import { employeeList } from "./utils/employeeUtil";
import { useState } from "react";
import axios from "axios";

export const Search=()=>{

    const inputRef=useRef(null);

    const[emp,setEmp]=useState({});

    const searchEmp=async ()=>{
        let id=(inputRef.current.value)

        try{

            const response=await axios.get(`http://localhost:3000/findEmp/${id}`);
       
            setEmp(response.data)  

        }catch(error){
            console.log(error)
        }

    }

    return(
        <>
         <h5 className="fg-primary">Search Page</h5>
        <label htmlFor="id">ID</label>
        <input type="text" id="id" ref={inputRef} className="form-control" ></input>
        <button onClick={()=>searchEmp()} className="btn-solid theme-success">Search</button>
  
       <p className="fg-info">ID:{emp.id}</p>
       <p className="fg-info">NAME: {emp.name}</p>
       <p className="fg-info">SALARY: {emp.salary}</p>
     
        </>
    )
}