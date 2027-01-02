import { useParams,useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { employeeList } from "./utils/employeeUtil";
import axios from "axios";

export const Delete=()=>{

    const navigate=useNavigate();
    let {id}=useParams();

    useEffect(()=>{

       const delEmp= async ()=>{

        try{
            
            let response=await axios.delete(`http://localhost:3000/delete/${id}`);

        }catch(error){
              
          console.log(error)

        }
        
    }
    

       delEmp();
       navigate("/home/empList");

    },[])


    return(
        <>
        <h5 className="fg-primary">Delete Page</h5>
        </>
    )

}