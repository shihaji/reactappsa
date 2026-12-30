import { useState } from "react"

export const ApiDemo=()=>{

    const[id,setId]=useState("");

    const getMethod=()=>{ 

     fetch(`https://jsonplaceholder.typicode.com/posts/${id}`) // promise
    .then(response =>  response.json())
    .then(json => console.log(json))
        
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