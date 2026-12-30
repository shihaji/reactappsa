import { useState } from "react"
import axios from "axios";

export const ApiDemo=()=>{

    const[id,setId]=useState("");

    const getMethod=async ()=>{ 

     try{
       let response= await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
       console.log(response.data)
      }catch(error){
        console.error(error)
      }
        
    
    }

    return(
        <>
        <h4 className="fg-primary">Http Methods</h4>

        <h5 className="fg-danger">Get Method</h5>
        
        <label htmlFor="id">ID</label>
        <input type="text" onChange={(e)=>setId(e.target.value)} className="form-control" />
        <button onClick={()=>getMethod()} className="btn-solid theme-info">Get Data</button>
        </>
    )

}