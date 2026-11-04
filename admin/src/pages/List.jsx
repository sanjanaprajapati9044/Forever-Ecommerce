import React from 'react'
import axios from 'axios'
import {backendUrl} from '../App'
import { useState, useEffect } from 'react'
import {toast} from 'react-toastify'
import {currency} from '../App'
const List = ({token}) => {
    const [list, setList] = useState([])

    const fetchList = async () => {
     
        try{
            const response = await axios.post(backendUrl + '/api/product/list',{headers:{token}});
            
            if(response.data.products){
                setList(response.data.products)
                console.log(response.data.products)
                console.log(list)
            }else{
                toast.error(response.data.message)
            }
         
        }catch(error){
          console.log(error)
          toast.error(error.message)
        }

    }
    useEffect(()=>{
        fetchList();
        console.log(list)
    },[])

    const removePruduct = async (_id) => {
        try{
            const response =  await axios.post(backendUrl + '/api/product/remove',{_id}, {headers:{token}})
            if(response.data.success){
                toast.success(response.data.message)
                await fetchList();
            }
            console.log(response.data)
        }catch(error){
            console.log(error.message)
        }
    }
  return (
    <>
     <div className='flex flex-col  items-start gap-4' >
       <p className='font-bold'>All Products</p>
       <div className='grid grid-cols-6 w-full px-4 py-2 bg-blue-200'>
        <p className="text-[15px] font-[600] ">Image</p>
        <p className="text-[15px] font-[600] col-span-2 ">Name</p>
        <p className="text-[15px] font-[600] ">Category</p>
        <p className="text-[15px] font-[600] ">Price</p>
        <p className="text-[15px] font-[600] ">Action</p>
       </div>
      </div>
      {
        list.map((item, index)=>{
            return (<div key={index} className='grid grid-cols-6 border border-gray-200 py-2 px-4 '>
                <img className=' w-8 h-8'  src={item.image[0]} />
                <p className='col-span-2'>{item.name}</p>
                <p className=''>{item.category}</p>
                <p className=''>{currency}{item.price}</p>
                <p onClick={() => removePruduct(item._id)} className=''>X</p>
            </div>
        )})
      }
    </>
  )
}

export default List