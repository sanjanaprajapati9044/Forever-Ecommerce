import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import {toast} from 'react-toastify'
const Login = () => {
  const [currentState, setCurrentState] = useState('Login')
  const {token, setToken, navigate, backendUrl}  = useContext(ShopContext);
  
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try{
      if(currentState === 'Login'){ 
        const response = await axios.post(backendUrl + '/api/user/login', {email,password});
        if(response.data.success){
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token)
          navigate('/') 
          
        }else{
          toast.error(response.data.message);
        }
      }else{
        const response = await axios.post(backendUrl + '/api/user/register',{name, email, password});
        if(response.data.success){
          setToken(response.data.token);
          console.log(response.data.token);
          localStorage.setItem('token', response.data.token)
          toast.success("Successfully signup")
          navigate('/')
        }
        else{
          toast.error(response.data.message);
          console.log('signup error')
        }
      }
    }catch(error){
      toast.error(error.message);
    }

  }

  useEffect(() => {
    if(token){
      navigate('/')
    }
  },[])
  return (
    <form onSubmit={onSubmitHandler} action="" className="flex flex-col w-full items-center sm:max-w-96 m-auto mt-14 gap-4 text">
     <div className="inline-flex items-center gap-2 mt-10">
      <p className='prata-regular text-3xl '>{currentState}</p>
      <hr className='border-none h-[2px] w-8 bg-blue-500' />
     </div>
     {
      currentState === 'Login' ? '': <input onChange={(e)=>setName(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border-gray-400 border rounded ' placeholder='Name' required /> 
     }
     <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border-gray-400 border rounded ' placeholder='Email' required />
     <input onChange={(e)=>setPassword(e.target.value)} value={password} type="password" className='w-full px-3 py-2 border-gray-400 border rounded ' placeholder='Password' required/>
     <div className="w-full flex justify-between text-sm mt-[-8px]">
      <p className=''>Forgot your password?</p>
      {
        currentState === 'Login' ? 
        <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer'>Create account</p> : 
        <p onClick={()=>setCurrentState('Login')} className='cursor-pointer' > Login</p>
      }
     </div>
     <button className='bg-black px-8 py-2 mt-3 text-white hover:opacity-[0.7]'>{currentState === 'Login' ? 'Login' : 'Sign Up'}</button>
    </form>
  )
}

export default Login