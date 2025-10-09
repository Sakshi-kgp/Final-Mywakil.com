import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Also required!
import { useNavigate } from 'react-router-dom';
import { backendUrl } from '../App'
function Login({setToken}) {
  const [currentState,setCurrentState]=useState("Login")

  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
const navigate = useNavigate(); 
  //
  const [showPassword, setShowPassword] = useState(false);
//
  const handleFormSubmission= async(event)=>{
    event.preventDefault();
    try{
   if(currentState==="Sign Up"){
    const response=await axios.post(backendUrl + '/api/user/register',{name,email,password})
  if(response.data.success){
 setToken(response.data.token)
   toast.success(response.data.message)
    navigate('/');
  }else{
 toast.error(response.data.message)
  }
   }
   else{
const response=await axios.post(backendUrl +'/api/user/login',{email,password})
if(response.data.success){
 setToken(response.data.token)
   toast.success(response.data.message)
    navigate('/');
  } else{
 toast.error(response.data.message)
  }
   }
    }
    catch(error){
console.log(error);
toast.error(error.message)
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'> 
 <form onSubmit={handleFormSubmission} className='bg-white w-full max-w-md mx-auto mt-10 p-8 rounded-2xl shadow-lg space-y-6'>
  <div className='text-center'>
    <p className='text-2xl font-bold text-gray-800'>{currentState}</p>
  </div>
  {
    currentState==="Login"? null :(
      <input type='text'  value={name} onChange={(e)=>setName(e.target.value)} placeholder='Name' required className='w-full px-4 py-3 border border-gray-300  rounded-md focus:outline-none focus:ring-green-500'/>
    )
  }

  <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}  placeholder='Email'className='w-full px-4 py-3 border border-gray-300  rounded-md focus:outline-none focus:ring-green-500' required/>
  {/* <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}  placeholder='Password'className='w-full px-4 py-3 border border-gray-300  rounded-md focus:outline-none focus:ring-green-500' required/> */}
<div className="relative">
  <input
    type={showPassword ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Password"
    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 pr-10"
    required
  />
  <span
    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-sm text-gray-600"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "Hide" : "Show"}
  </span>
</div>

  <div className='flex justify-between text-sm text-blue-600'> 
    {/* <p className='cursor-pointer hover:underline'>Forget password</p> */}
    {
      currentState==="Login"?(
        <p className='cursor-pointer hover:underline' onClick={()=>setCurrentState("Sign Up")}>Create account</p>
      ):(
        <p className='cursor-pointer hover:underline' onClick={()=>setCurrentState("Login")}>Login Here</p>
      )
    }
  </div>

  <button type='submit' className='w-full bg-green-600 hover:bg-green-800 text-white font-semibold py-3 rounded-md transition duration-300'>{currentState==="Login"? "Sign In" : "Sign Up"} </button>
 </form>
 </div>
  )
}

export default Login