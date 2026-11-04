import React, { useState } from 'react'
import {useContext, useEffect } from 'react'
import {assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import { useLocation,} from 'react-router-dom'

const Searchbar = () => {
    const {search,setSearch, showSearch, setShowSearch} = useContext(ShopContext)
    const [visible, setVisible] = useState(false)
    const location = useLocation();
    useEffect(()=>{
        if(location.pathname.includes('collection')){
            setVisible(true)
        }else{
            setVisible(false)
        }
    },[location])
  return showSearch ? (
    <div className="border-t bg-gray-50 text-center p-4 ">
        <div className="inline-flex items-center justify-center border-gray-400 px-5 w-96 border-1 p-1 rounded ">
            <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} className='flex-1 outline-none bg-inherit text-sm' placeholder='' />
            <img className='w-8' src={assets.search_icon} alt="search" />
        </div>
        <img onClick={()=>setShowSearch(false)} className='inline w-4 cursor-pointer ml-4' src={assets.cross_icon} alt="" />

    </div>
  ) : null
}

export default Searchbar