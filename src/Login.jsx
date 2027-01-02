
import { useState } from "react"
import { userList } from "./utils/userUtil";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "./authContext";
import { User } from "./model/user";

export const Login=()=>{

    const [message,setMessage]=useState("");

    const {login}=useAuth()

    const{register,handleSubmit,formState:{errors,isValid}}=useForm({mode:"onChange"})

    const navigate=useNavigate();

    const authUser=async(data)=>{
   
        const {name,password}=data;

    try{

    let response=await axios.post("http://localhost:3000/login",
        new User(name,password));
    console.log(response.data)

    }catch(error){
 
    console.log(error)    

    }

    let us=userList.find(u=>u.name==name && u.password==password)

      if(us){
           // localStorage.setItem("flag","true")
           login();
           navigate("home") 
        }else{
            setMessage("Invalid name or password")
        }

    }

    return (
        <>
        <h5 className="fg-primary">Login Page!!!</h5>
        <h6 className="fg-danger">{message}</h6>
       
    
        <form onSubmit={handleSubmit(authUser)}>
         <label htmlFor="name">Name:</label>
         <input type="text" {...register("name",{
            required:"Name is mandatory",
            minLength:{
                value:3,
                message:"Minimum 3 characters"
            },
            pattern:{
                value:/^[a-z]{3,10}$/,
                message:"Only lower case alphabets min 3 and max 10"
            }
         })} id="name" className="form-control"></input>
         <p className="fg-danger">{errors.name?.message}</p>

         <label htmlFor="password">Password:</label>
         <input type="password" {...register("password",{
            required:"Password is mandatory",
            minLength:{
                value:4,
                message:"Password should be of min 4 digits"
            },
            pattern:{
                value:/^[\d]{4,10}$/,
                message:"Password should be min 4 letter and max 10 letter"
            }
         })} id="password" className="form-control"></input>
         <p className="fg-danger">{errors.password?.message}</p>

         <button type="submit" disabled={!isValid} className="btn-solid theme-primary">Login</button>

        </form>
        
        </>

    )
}