import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { backendUrl,currency } from '../App'
import { assets } from '../assets/assets'
import { useEffect } from 'react'
import {toast} from 'react-toastify'

const Order = ({token}) => {
 const [orders, setOrders] = useState([])

 const fetchAllOrders = async () => {

  if(!token){
    return null;
  }
  
  try{
    console.log('token', token)
    const response = await axios.post(backendUrl + '/api/order/list' , {}, {headers:{token}})
    console.log(typeof(token))  
    if(response.data.success){
      setOrders(response.data.orders)
    }else{
      toast.error("really",response.data.message)
    }
  }catch(error){
   console.log("really",error.message)
  }
 }

 const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/status', {orderId, status:event.target.value}, {headers:{token}})
      console.log("response from backend", response)
      if(response.data.success){
        await fetchAllOrders ();
      }
    } catch (error) {
      console.log(error)
      console.log(response.data.message)
    }
 }
  useEffect(()=>{
    fetchAllOrders();
  },[])

  return (
    <>
    <div className="">
        <h3>Order Page</h3>
        {
          orders.map((order, index)=>(
            <div className='flex justify-evenly items-start m-2 border py-10' key={index}>
             <img className='h-16 w-16 ' src={assets.parcel_icon} alt="" />
             <div className=''>
                <div className='pb-3'>
                  {
                    order.items.map((item, index)=>{
                      if(index === order.items.length - 1){
                        return <p key={index}> {item.name} X {item.quantity} <span>{item.size}</span></p>
                      }else{
                        return <p key={index}> {item.name} X {item.quantity} <span>{item.size}</span>,</p>
                      }
                    })
                  }
                </div>
                <div>
                  <p className='font-[500] mb-3'>{order.address.firstName + " " + order.address.lastName}</p>
                  <p>{order.address.street + ","}</p>
                  <p>{order.address.city + ", " + order.address.state + ", " + order.address.country + ", " + order.address.zipcode }</p>
                </div>
                <p>{order.address.phone}</p>
             </div>
             <div>
              <p className='mb-3'>Items: {order.items.length}</p>
              <p>Payment Method: {order.paymentMethod}</p>
              <p>Payment: {order.payment ? 'Done' : 'Pending'}</p>
              <p>Date: {new Date(order.date).toLocaleDateString()}</p>
             </div>
             <p>{currency}{order.amount}</p>
             <select onChange={(event)=>statusHandler(event, order._id)} value={order.status} className='border-2 border-gray-600' name="" id="">
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="shipping">shipping</option>
                <option value="Packing">Packing</option>
                <option value="Order Placed">Order Placed</option>
                <option value="Delivered">Delivered</option>
             </select>
            </div>
          ))
        }
    </div>
    </>
  )
}

export default Order