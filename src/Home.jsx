import { Link, Outlet } from "react-router-dom"

export const Home=()=>{

    return(
        <>
         <h4 className="fg-primary">Home Page</h4>

         <Link to="register" className="ms-4">Register</Link>
         <Link to="search" className="ms-4">Search</Link>
         <Link to="delete" className="ms-4">Delete</Link>
         <Link to="empList" className="ms-4">Employee List</Link>
         <Link to="update" className="ms-4">Update Employee</Link>
         <Link to="apiDemo" className="ms-4">Api Demo</Link>
         <Link to="logout" className="ms-4">Logout</Link>
     
         <Outlet/>

        </>
    )
}