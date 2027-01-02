import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

import axios from "axios"

export const EmployeeList=()=>{

    const [employees,setEmployees]=useState([])

    useEffect(()=>{

        const getAll=async ()=>{

            try{
            let response=await axios.get("http://localhost:3000/allEmp");
        
            setEmployees(response.data.employees)

            }catch(error){
              console.log(error)
            }
        }

        getAll()

    },[])


    return(
        <>
        <h5 className="fg-primary">Employee List</h5>
        <table className="table theme-success table-bordered">
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>SALARY</th>
            </tr>

            {employees.map(e=>(
                <tr key={e.id}>
                    <td>{e.id}</td>
                    <td>{e.name}</td>
                    <td>{e.salary}</td>
                    <td><Link to={`/home/delete/${e.id}`}>Delete</Link></td>
                </tr>
            ))}
 
        </table>
        </>
    )

}