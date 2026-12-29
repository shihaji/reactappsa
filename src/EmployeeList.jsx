import { Link } from "react-router-dom"
import { employeeList } from "./utils/employeeUtil"

export const EmployeeList=()=>{

    return(
        <>
        <h5 className="fg-primary">Employee List</h5>
        <table className="table theme-success table-bordered">
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>SALARY</th>
            </tr>

            {employeeList.map(e=>(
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