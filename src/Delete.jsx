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

            if(id>=0){
            let response=await axios.delete(`http://localhost:3000/delete/${id}`);

            navigate("/home/empList");

            }
        }catch(error){
              
          console.log(error)

        }
        
       }

       delEmp();

    },[id])


    return(
        <>
        <h5 className="fg-primary">Delete Page</h5>
        </>
    )

}