
import { useState } from "react"
import { Employee } from "./model/employee";
import { employeeList } from "./utils/employeeUtil";
import {useForm} from "react-hook-form";
import axios from "axios";

export const Register=()=>{

    const{register,handleSubmit,formState:{errors,isValid}}=useForm({mode:"onChange"})

    const[message,setMessage]=useState("")
    const[erMsg,setErMsg]=useState("") 


    const regEmployee=async (data)=>{
        
        const {id,name,salary}=data;
        let e=new Employee(id,name,salary);

        try{

            let response=await axios.post("http://localhost:3000/register",e);

            

        }catch(error){
            setErMsg("Id already exists!!") 
            setMessage("Employee Registered...")

        }


        
    }

    return(
        <>
        <h5 className="fg-primary">Register Page</h5>
         
         <h6 className="fg-danger">{erMsg}</h6>

        <form onSubmit={handleSubmit(regEmployee)}>
         <label htmlFor="id">ID</label>
         <input type="number" {...register("id",{
            required:"Id is mandatory",
            min:{
                value:100,
                message:"Id should be above 100"
            },
            max:{
                value:1000,
                message:"Id should be max of 1000"
            },
            pattern:{
                value:/^[\d]{3,}$/,
                message:"Only digits allowed"
            }
         })} id="id" className="form-control"></input>

        <p className="fg-danger">{errors.id?.message}</p>
        
       <label htmlFor="name">Name:</label>
       <input type="text" {...register("name",{
         required:"Name is mandtory",
         minLength:{
            value:3,
            message:"minimum 3 letters mandatory"
         },
         maxLength:{
            value:10,
            message:"maximum 10 letters only"
         },
         pattern:{
            value:/^[a-z]+$/,
            message:"Only lower case alphabets"
         }

       })} id="name" className="form-control"></input>
       <p className="fg-danger">{errors.name?.message}</p>
      
       <label htmlFor="salary">Salary:</label>
       <input type="number" {...register("salary",{
          required:"Salary is mandatory",
          min:{
            value:20000,
            message:"Min salary should be 20000"
          },
          max:{
            value:500000,
            message:"Max salary should be less then 50000"
          },
          pattern:{
            value:/^[\d]+$/,
            message:"Salary should be in digits"
          }
       })} id="salary" className="form-control"></input>
       <p className="fg-danger">{errors.salary?.message}</p>

        <button type="submit" disabled={!isValid} className="btn-solid theme-primary">Register</button>

        </form>

        <p className="fg-success">{message}</p>
    

        </>
    )

}