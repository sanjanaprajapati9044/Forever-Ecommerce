import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import {backendUrl} from '../App'
import {toast} from 'react-toastify'
const Login = ({setToken}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onSubmitHandler = async (e) => {
     e.preventDefault();
     try{
      const response = await axios.post(backendUrl + '/api/user/admin',{email,password})
      if(response.data.success){
        setToken(response.data.token)
        localStorage.setItem('token', response.data.token) 
        
      }else{
      toast.error(response.data.message)
      }
     }catch(error){
      toast.error("really" + error.message)
     }
    }
  return (
    <>
   <div className='w-full h-full flex justify-center items-center '>
    <div className='h-96 w-96 flex flex-col px-2 py-3 items-center border border-gray-200 mt-32 shadow-lg shadow-gray-400 rounded '>
        <h1 className='text-center text-[25px] font-bold mb-8'>Admin Panel</h1>
        <form onSubmit={onSubmitHandler}   className='flex flex-col justify-center w-full px-3 gap-3 rounded '>

            <div className="flex w-full flex-col">
                <input onChange={(e)=>setEmail(e.target.value)} value={email} className='w-full px-2 py-1 mb-3 border border-gray-200 rounded ' type="email" placeholder='Enter name' required/>
            </div>

            <div className="flex flex-col w-full">
                <input onChange={(e)=>setPassword(e.target.value)} value={password} className='w-full px-2 py-1 mb-3 border border-gray-200 rounded ' type="password" placeholder='Enter password' required />
            </div>
             <p className='text-right text-blue-700 underline '>reset password</p>
            <button className='rounded border bg-black text-white px-4 py-1 mt-4 hover:opacity-[0.7] '>Login</button>
            <p className='text-center text-[12px] mt-8'>Already have an account?<span className='underline text-blue-700'>Signup</span></p>
        </form>
    </div>
   </div>
    </>
  )
}

export default Login