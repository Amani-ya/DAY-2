import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Signup from './Components/Signup'
import Login from './Components/Login'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
import StateBasics from './Components/StateBasics'
import Counter from './Components/Counter'
import Name from './Components/Name'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar/>
    <Routes>
    <Route path='/login' element={<Login/>}/>
    <Route path='/' element={<Signup/>}/>
    <Route path='/state' element={<StateBasics/>}/>
    <Route path='/counter' element={<Counter/>}/>
    <Route path='/name' element={<Name/>}/>
    </Routes>
    
  
  
    </>
  )
}

export default App
