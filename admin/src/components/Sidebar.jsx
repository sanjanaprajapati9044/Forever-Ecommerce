import React from 'react'
import {NavLink} from 'react-router-dom'
import { IoMdAddCircleOutline } from "react-icons/io";
import { ImList2 } from "react-icons/im";
import { FaFirstOrder } from "react-icons/fa";

const Sidebar = () => {
  return (
   <>
   <div className="w-[18%] flex flex-col  pl-10 py-10 justify-start gap-10 min-h-screen border-r-2 border-gray-200">
    <NavLink className='flex gap-3 justify-start items-center border border-gray-200 py-2 px-2'  to='/add'>
       <div className='text-2xl'><IoMdAddCircleOutline /></div>
       <p className='hidden md:block'>Add Items</p>
    </NavLink>
    <NavLink className='flex gap-3 justify-start items-center border border-gray-200 py-2 px-2' to='/list'>
       <div className='text-2xl'> <ImList2 /></div>
       <p className='hidden md:block'>List Items</p>
    </NavLink>
    <NavLink className='flex gap-3 justify-start items-center border border-gray-200 py-2 px-2' to='/order'>
       <div><FaFirstOrder /></div>
       <p className='hidden md:block'>Orders</p>
    </NavLink>
   </div>
   </>
  )
}

export default Sidebar