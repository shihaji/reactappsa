import { Login } from './Login'
import { Header } from './Header'
import { Home } from './Home'
import { useState } from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import { Register } from './Register'
import { Search } from './Search'
import { Delete } from './Delete'
import { EmployeeList } from './EmployeeList'
import { Update } from './Update'

function App() {

  const [flag,setFlag]=useState(true)
  const [name,setName]=useState("")
  return (
    <>
    <Header/>
    <Router>
      <Routes>
        <Route path="" element={<Login/>}/>
        <Route path="home" element={<Home/>}>
        <Route path="register" element={<Register/>}/>
        <Route path="search" element={<Search/>}/>
        <Route path="delete" element={<Delete/>}/>
        <Route path="empList" element={<EmployeeList/>}/>
        <Route path="update" element={<Update/>}/>

        </Route>
      </Routes>
    </Router>

    
   
    </>
  )
}

export default App
