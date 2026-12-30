import { Login } from './Login'
import { Header } from './Header'
import { Home } from './Home'
import { useState } from 'react'
import { BrowserRouter as Router,Routes,Route, Navigate } from 'react-router-dom'
import { Register } from './Register'
import { Search } from './Search'
import { Delete } from './Delete'
import { EmployeeList } from './EmployeeList'
import { Update } from './Update'
import { ProtectedRoute } from './ProtectedRoute'
import { Logout } from './Logout'
import { AuthProvider } from './authContext'
import { ApiDemo } from './ApiDemo'

function App() {

  const [flag,setFlag]=useState(true)
  const [name,setName]=useState("")
  return (
    <>
    <Header/>

    <AuthProvider>
    <Router>
      <Routes>
        <Route path="" element={<Login/>}/>
        <Route element={<ProtectedRoute/>}>
        <Route path="home" element={<Home/>}>
         <Route path="register" element={<Register/>}/>
         <Route path="search" element={<Search/>}/>
         <Route path="delete" element={<Delete/>}/>
         <Route path="empList" element={<EmployeeList/>}/>
         <Route path="update" element={<Update/>}/>
         <Route path="delete/:id" element={<Delete/>} />
         <Route path="apiDemo" element={<ApiDemo/>}/>
         <Route path="logout" element={<Logout/>}/>
        </Route>
        </Route>
        <Route path="*" element={<Navigate to="/"/>}/>
      </Routes>
    </Router>
</AuthProvider>
    
   
    </>
  )
}

export default App
