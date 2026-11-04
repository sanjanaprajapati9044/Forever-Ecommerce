import React, { useState, useContext} from 'react'
import { NavLink,Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { FaHome } from "react-icons/fa";
import { BsFillCollectionFill } from "react-icons/bs";

const Navbar = () => {

  const [visible, setVisible] = useState(false)

  const {setShowSearch, getCartCount, navigate, token, setToken, setCartItems} = useContext(ShopContext);

  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    
  }
  return (
    <div className="flex items-center justify-between py-5 font-medium">
       <Link to='/' > <img src={assets.logo}  className='w-20 md:23' alt='' />  </Link>
       <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <NavLink to="/"className='flex flex-col items-center gap-1 '>
          <p>Home</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to="/Collection"className='flex flex-col items-center gap-1 '>
          <p>Collection</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to="/about"className='flex flex-col items-center gap-1 '>
          <p>About</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to="/contact"className='flex flex-col items-center gap-1 '>
          <p>Contact</p>
          <hr className='w-3/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink> 
       </ul>
       <div className='flex items-center gap-6'>
          <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className='w-15 cursor-pointer' alt=""  />

          <div className='group relative'>
           <img onClick={()=>token ? null : navigate('/login')} className='w-7 cursor-pointer' src={assets.profile_icon}/>
            {/* Dropdown Menu */}
            { token &&
            <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
              <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                <p className='corsor-pointer hover:text-black'>My Profile</p>
                <p onClick={()=>navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
                <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
              </div>
            </div>
            }
          </div>

          <Link to='/cart' className="relative">
            <img src={assets.cart_icon} className='w-6 min-w-5' alt="" />
            <p className='absolute right-[-5px] bottom-[-5px]  w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
          </Link>
          <img  onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-7 cursor-pointer sm:hidden' />
       </div>

      {/* Side bar menu for small screens  */}
      <div className={`fixed  top-0 right-0 bottom-0 overflow-hidden bg-white transition-transform duration-1000 ease-in-out pl-4 py-4 ${visible ? 'w-[80%] translate-x-0' :'w-[80%]  translate-x-full' }`} >
        <div className='flex flex-col text-gray-600 h-[90%]'>
          <div onClick={()=>{setVisible(false)}} className='flex items-center gap-4 p-3 h-20'>
            <img className ='h-4 rotate-180  h-7' src={assets.dropdown_icon} alt="" />
            <p className='text-xl font-[700]'>Back</p>
          </div>
          <div className="flex flex-col h-[80%] justify-">
            <NavLink onClick={()=>setVisible(false)} className='py-4 pl-6 text-xl ' to="/"><FaHome />Home</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-4 pl-6 text-xl ' to="/Collection"><BsFillCollectionFill />Collection</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-4 pl-6 text-xl ' to="/about">About</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-4 pl-6 text-xl ' to="/contact">Contact</NavLink>
          </div>
        </div>
        <div className="w-full  flex justify-cente pr-4">
          <button className='text-2xl bg-blue-700 px-4 py-2 pb-3 text-white rounded w-full '>Logout</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar