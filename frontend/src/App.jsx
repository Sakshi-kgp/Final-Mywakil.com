import React from 'react'
import { useState } from 'react';
import {ToastContainer} from 'react-toastify'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav'
import Footer from './components/footer'
import Login from './components/Login'
import Signup from './components/Signup';
import Home from './components/Home';
import About from './components/About';


export const backendUrl="http://localhost:4000"

export default function App() {
  const [token,setToken]=useState("")
  return (
<>
<ToastContainer/>
<header>
  <Nav/>
</header>


<Routes>
  <Route path="/" element={<Home/>}/>
   <Route path="/about" element={<About/>}/>
   <Route path="/login" element={<Login setToken={setToken}/>} />
    <Route path="/signup" element={<Signup />} />
</Routes>

<Footer/>
 </>
   
    
  )
}
