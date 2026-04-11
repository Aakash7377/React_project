import React from 'react'
import { useNavigate } from 'react-router-dom';

const Nav2 = () => {
    const navigate = useNavigate()
  return (
    <div className='py-1 px-2 bg-cyan-400'>

      <button onClick={()=>{
        navigate('/')
      }} className='bg-amber-400 py-3 px-4 rounded m-3 cursor-pointer active:scale-95 '>Return to Home Page</button>
       <button onClick={()=>{
        navigate(-1)
       }} className='bg-amber-400 py-3 px-4 rounded m-3 cursor-pointer active:scale-95 '>Back</button>
    </div>
  )
}

export default Nav2