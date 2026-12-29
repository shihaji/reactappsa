import { Login } from './Login'
import { Header } from './Header'
import { Home } from './Home'
import { useState } from 'react'

function App() {

  const [flag,setFlag]=useState(true)

  return (
    <>
    <Header/>

    {flag?<Login fl={setFlag}/>:<Home/>}
   
    </>
  )
}

export default App
