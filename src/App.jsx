import { Login } from './Login'
import { Header } from './Header'
import { Home } from './Home'
import { useState } from 'react'

function App() {

  const [flag,setFlag]=useState(true)
  const [name,setName]=useState("")
  return (
    <>
    <Header/>

    {flag?<Login flag={setFlag} na={setName}/>:<Home na={name}/>}
   
    </>
  )
}

export default App
