import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='flex flex-row justify-between  md:p-4'>
        <div className='flex flex-col items-center'>
            <img src="/info.png" alt="" className='w-[64px]'/>
           <Link to='/asklawyer'>  <button  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:bg-blue-50">Ask a lawyer</button></Link></div>
     <div className='flex flex-col items-center'>
        <img src="/Lawyer.png" alt="" />
        <Link to='/lawyers'> <button className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:bg-blue-50">Lawyer directory</button></Link></div>

     <div className='flex flex-col items-center'>
        <img src="/rights.png
        " alt="" />
       <Link to='/rights'> <button className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:bg-blue-50">Know your rights</button></Link></div>
        <div className='flex flex-col items-center'>
        <img src="/convert.png
        " alt="" className='w-[64px]'/>
    
        <Link to='/document'>
        <button className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:bg-blue-50">Documents generation</button></Link></div>
    </div>
  )
}

export default Footer