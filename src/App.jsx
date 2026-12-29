import { Login } from './Login'
import { Header } from './Header'
import { Home } from './Home'
import { useState } from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'

function App() {

  const [flag,setFlag]=useState(true)
  const [name,setName]=useState("")
  return (
    <>
    <Header/>
    <Router>
      <Routes>
        <Route path="" element={<Login/>}/>
        <Route path="home" element={<Home/>}/>
      </Routes>
    </Router>

    
   
    </>
  )
}

export default App
