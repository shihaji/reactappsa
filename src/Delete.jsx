import { useParams,useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { employeeList } from "./utils/employeeUtil";

export const Delete=()=>{

    const navigate=useNavigate();
    let {id}=useParams();

    useEffect(()=>{

        let i=employeeList.findIndex(e=>e.id==id)

        if(i>=0){
            employeeList.splice(i,1);
        }

        if(id){
            navigate("/home/empList")
        }


    },[])


    return(
        <>
        <h5 className="fg-primary">Delete Page</h5>
        </>
    )

}