import { useState } from "react"
import axios from "axios";

export const ApiDemo=()=>{

    const[id,setId]=useState("");
    const[title,setTitle]=useState("")
    const[body,setBody]=useState("")
    const[userId,setUserId]=useState("")

    
    const getMethod=async ()=>{ 

     try{
       let response= await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
       console.log(response.data)
      }catch(error){
        console.error(error)
      }
        
    }

    const postMethod= async ()=>{

    try{

     let response=   await axios.post('https://jsonplaceholder.typicode.com/posts',{
     title: title,
     body: body,
     userId: userId,
     },
     {
    headers: {
    'Content-type': 'application/json; charset=UTF-8',
     },
     }
    )

    console.log(response.data)

    }catch(error){
      console.error(error)
    }

    }

    const putMethod= async ()=>{
  
    try{

        let response=await axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`,
    {
    id: id,
    title: title,
    body: body,
    userId: userId,
    },
    {
      headers: {
    'Content-type': 'application/json; charset=UTF-8',
    },  
    }
      )

       console.log(response.data)

       }catch(error){
         console.error(error)
       }


    }

    const deleteMethod= async ()=>{

    
      try{

      let response=await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
  
      console.log(response.data)

      }catch(error){
        console.error(error)
      }
    }

    const patchMethod= async ()=>{

     try{
    let response=await axios.patch(`https://jsonplaceholder.typicode.com/posts/${id}`,
    {
        title: title, 
    },
    {
        headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
    }
  )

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
      
        <hr></hr>

        <h5 className="fg-danger">Post Method</h5>
        
        <label htmlFor="title">Title</label>
        <input type="text" id="title" className="form-control" onChange={(e)=>setTitle(e.target.value)}></input>
        <label htmlFor="body">Body</label>
        <input type="text" id="body" className="form-control" onChange={e=>setBody(e.target.value)}/>
        <label htmlFor="userId">UserId</label>
        <input type="text" id="userId" className="form-control" onChange={e=>setUserId(e.target.value)}/>
        
        <button onClick={()=>postMethod()} className="btn-solid theme-warning">Post Method</button>

        <hr></hr>
        <h5 className="fg-danger">Put Method</h5>
        
        <label htmlFor="id">ID</label>
        <input type="text" onChange={(e)=>setId(e.target.value)} className="form-control" />
        <label htmlFor="title">Title</label>
        <input type="text" id="title" className="form-control" onChange={(e)=>setTitle(e.target.value)}></input>
        <label htmlFor="body">Body</label>
        <input type="text" id="body" className="form-control" onChange={e=>setBody(e.target.value)}/>
        <label htmlFor="userId">UserId</label>
        <input type="text" id="userId" className="form-control" onChange={e=>setUserId(e.target.value)}/>
        <button onClick={()=>putMethod()} className="btn-subtle theme-success" >Put Method</button>
       
       <hr></hr>
        <h5 className="fg-danger">Delete Method</h5>
        <label htmlFor="id">ID</label>
        <input type="text" onChange={(e)=>setId(e.target.value)} className="form-control" />
        <button onClick={()=>deleteMethod()} className="btn-text theme-danger">Delete Method</button>

        <hr></hr>
        <h5 className="fg-danger">Patch Method</h5>
        <label htmlFor="id">ID</label>
        <input type="text" onChange={(e)=>setId(e.target.value)} className="form-control" />
        
        <label htmlFor="title">Title</label>
        <input type="text" id="title" className="form-control" onChange={(e)=>setTitle(e.target.value)}></input>
        <button onClick={()=>patchMethod()} className="btn-solid theme-info">Patch Method</button>

        </>
    )

}