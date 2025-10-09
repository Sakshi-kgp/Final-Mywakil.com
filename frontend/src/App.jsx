import React, { useEffect } from 'react'
import { useState } from 'react';

import {ToastContainer} from 'react-toastify'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav'
import Footer from './components/Footer'
import Login from './components/Login'
import Signup from './components/Signup';
import Home from './components/Home';
import About from './components/About';
import LawyersList from './components/LawyersList';
import Box1 from './components/box/Box1'
import Consultation from './components/box/Consultation';
import AskALawyer from './components/box/AskALawyer';
import KnowYourRight from './components/box/KnowYourRight';
import LawyerRegistrationForm from './components/box/LawyerRegistrationForm';
import BackToTopButton from './components/BackToTopButton';
export const backendUrl="http://localhost:4000"

export default function App() {
  const [token,setToken]=useState(localStorage.getItem('token'|| ''))
  useEffect(()=>{
    localStorage.setItem('token',token)
  },[token])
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
    <Route path="/lawyers" element={<LawyersList />} />
    <Route path="/consultation" element={<Consultation />} />
     <Route path="/asklawyer" element={<AskALawyer />} />
     <Route path="/rights" element={<KnowYourRight />} />
      <Route path="/iamlawyer" element={<LawyerRegistrationForm />} />
</Routes>

<Footer/>
 <BackToTopButton />
 </>
   
    
  )
}
