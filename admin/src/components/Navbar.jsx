import React from 'react'
import {assets} from '../assets/assets.js'
const Navbar = ({setToken}) => {
  return (
    <div className='flex justify-between px-30 h-20  w-auto py-6 border-b border-gray-200'>
        <img className='h-10' src={assets.logo} alt="" />
        <button onClick={()=>setToken('')} className='px-4 rounded bg-black hover:opacity-[0.7] text-white text-xl flex '>Logout</button>
    </div>

  )
}

export default Navbar