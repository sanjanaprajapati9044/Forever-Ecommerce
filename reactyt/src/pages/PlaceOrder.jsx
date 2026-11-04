import React from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useContext } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
const PlaceOrder = () => {
  const {navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext)
  const [method, setMethod] = useState('cod')

  const [formData, setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    zipcode:'',
    country:'',
    phone:''
  })
 
  const onChangeHandler = (e) => {
   const name = e.target.name
   const value = e.target.value
  
   setFormData(data => ({...data, [name]:value}))
  } 
  

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try{
     let orderItems = []
     for(const items in cartItems){
      for(const item in cartItems[items] ){
        if(cartItems[items][item] > 0){
          const itemInfo = structuredClone(products.find((product)=>product._id === items))
          console.log("itemInfo:",itemInfo)
          console.log("items",items)
          console.log(products.map(p=>p._id))
          if(itemInfo){
            itemInfo.size = item
            itemInfo.quantity = cartItems[items][item]
            orderItems.push(itemInfo)
          }
        }else{
          console.log("error Occured")
        }
      }
     }
     console.log(orderItems, JSON.stringify(orderItems))

     let orderData ={
      address:formData,
      items :orderItems,
      amount:getCartAmount() + delivery_fee
     }

     switch(method){

      //API  call for COD
      case 'cod' :
        const response = await axios.post(backendUrl + '/api/order/place', orderData, {headers:{token}})
        console.log(response.data)
        if(response.data.success){
          console.log(cartItems)
          navigate('/orders')
          setCartItems({})
        }else{
          toast.error(response.data.message)
        }
        break;

      case 'stripe':
        const responseStripe = await axios.post(backendUrl + '/api/order/stripe', orderData, {headers:{token}})
        console.log("responseStripe", responseStripe)
        if(responseStripe.data.success){
         const {session_url} = responseStripe.data
         console.log(session_url)
         window.location.replace(session_url)
        }else{
          toast.error(responseStripe.data.message)
        }
        break;

      default:
        break;
     }
  
    }catch(error){
      console.log(error.message);
      toast.error(error.message)
    }

    //verify Stripe
    const verifyStripe = async (req, res) => {
      const {orderId, success, userId} = req.body

      try{
        if(success === "true"){
          await orderModel.findByIdAndUpdate(orderId, {payment:true});
          await userModel.findByIdAndUpdate(userId, {cartData:{}})
          res.json({success:true,})
        }else{  
          res.json({success:false})
        }
      }catch(error){
        console.log(error.message);
        res.json({success:false, message:error.message})
      }
    }

  }

  return (
   <>
  <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-evenly items-start  gap-4 sm:pt-14 min-h-[80vh]'>
    {/*------------------------ Left Side ------------------*/}
    <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
      <div className="text-l flex justify-start sm:text-2xl my-3">
        <Title text1={'DELIVERY'} text2={'INFORMATION'} />
      </div>
      <div className="flex gap-3 w-full ">
        <input onChange={onChangeHandler} name='firstName' value={formData.firstName} className='border border-gray-300 w-[50%] rounded py-1.5 px-3.5' type="text" placeholder='First name'required />
        <input onChange={onChangeHandler} name='lastName' value={formData.lastName} className='border border-gray-300 w-[50%] rounded py-1.5 px-3.5' type="text" placeholder='Last name' required />
      </div>
      <div className="w-full flex flex-col gap-3 ">
        <input onChange={onChangeHandler} name='email' value={formData.email} className="border border-gray-300   rounded py-1.5 px-3.5" type="email" placeholder='Enter email' required/>
        <input onChange={onChangeHandler} name='street' value={formData.street} className="border border-gray-300   rounded py-1.5 px-3.5" type="text" placeholder='Street' required/>
      </div>
      <div className="w-full flex gap-3">
        <input onChange={onChangeHandler} name='city' value={formData.city} className='border border-gray-300  w-[50%] rounded py-1.5 px-3.5' type="text"  placeholder='City' required/>
        <input onChange={onChangeHandler} name='state' value={formData.state} className='border border-gray-300  w-[50%] rounded py-1.5 px-3.5' type="text"  placeholder='State' required />
      </div>
      <div className="w-full flex gap-3">
        <input onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className="border border-gray-300  w-[50%] rounded py-1.5 px-3.5" type="number" placeholder='Zipcode' required/>
        <input onChange={onChangeHandler} name='country' value={formData.country} className="border border-gray-300  w-[50%] rounded py-1.5 px-3.5" type="text" placeholder='Country' required />
      </div>
      <div className="w-full flex">
        <input onChange={onChangeHandler} name='phone' value={formData.phone} className='border border-gray-300 w-[100%] rounded py-1.5 px-3.5' type="tel" placeholder='Phone' required />
      </div>
    </div>
    {/*---------------- Right Side ---------------*/}
    <div className="flex flex-col gap-16">
      <div className="mt-3 min-w-80 flex justify-start">
        <CartTotal />
      </div>

      <div className=" flex flex-col gap-4">
        <div className='flex justify-start'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
        </div>
        {/*--------------- Payment Method Selection --------------*/}
        <div className="flex gap-3 flex-col lg:flex-row">
            <div onClick={()=> setMethod('stripe')} className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
                <p className={`min-w-3.5 h-3.5 border rounded-full border-gray-200 ${method == 'stripe' ? 'bg-green-700' :'' }  `}></p>
                <img className='h-8 mx-4' src={assets.stripe_logo} alt="" />
            </div>
            <div onClick={()=> setMethod('razorpay')} className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
                <p className={`min-w-3.5 h-3.5 border rounded-full border-gray-200 ${method == 'razorpay' ? 'bg-green-700' :'' }`}></p>
                <img className='h-7 mx-4' src={assets.razorpay_logo} alt="" />
            </div>
            <div onClick={()=> setMethod('cod')} className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border border-gray-200 rounded-full ${method == 'cod' ? 'bg-green-700' :'' }`}></p>
              <p className='text-gray-500 text-sm mx-4'>CASH ON DELIVERY</p>
            </div>
        </div>
        <div className="flex justify-end">
          <button type='submit' className='bg-black px-8 py-2 mt-3 text-white hover:opacity-[0.7]'>Place Order</button>
          </div>
      </div>
    </div>
  </form>
  </>
  )
}

export default PlaceOrder