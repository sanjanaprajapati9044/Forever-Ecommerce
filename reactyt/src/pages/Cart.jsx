import React, { useState,useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
const Cart = () => {
  const {products, currency, cartItems, updateQuantity, navigate} = useContext(ShopContext);
  const [cartData , setCartData] = useState([]);

  useEffect(()=>{
    const tempData = [];
    for(const items in cartItems){
      for(const item in cartItems[items]){
        if(cartItems[items][item] > 0){
          tempData.push({
            _id:items,
            size:item,
            quantity:cartItems[items][item]
          })
        }
      }
    }
    setCartData(tempData);
  },[cartItems]);
 
  return (
    <div className='text-2xl mb-3 '>
      <Title  text1={'YOUR'} text2={"CART"} /> 
      <div className="mt-8">
      {
        cartData.map((item, index)=>{
          const productData = products.find((product)=>product._id === item._id);
          
          return(
            <div key={index} className=' text-[15px] py-4 border-t border-b border-gray-300 text-gray-700 grid grid-cols-[3fr_1fr_1fr] sm:grid-cols-[4fr_2fr_2fr] items-center '>

              <div className='flex items-center w-full gap-8 '>
                <img className='w-16 sm:w-20' src={productData.image[0]} alt="" />
                <div className='flex flex-col justify-start'>
                  <p className='text-xs sm:text-lg font-medium'>{productData.name}</p>
                  <div className='flex items-center gap-5 mt-2'>
                    <p className='font-bold'>{currency}{productData.price}</p>
                    <p className='py-1 border bg-gray-100  sm:px-3'>{item.size}</p>
                  </div>
                </div>
              </div>
              <input onChange={(e)=>e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id, item.size,Number(e.target.value))} type='number' className='border max-w-1 sm:max-w-15  sm:px-2' min={1} defaultValue={item.quantity} />
              <img onClick={()=>updateQuantity(item._id,item.size,0)} className='w-5 h-5' src={assets.bin_icon} alt="" />
            
            </div> 
            
          )
        })
      }
      {
       cartData.length !== 0 ? 
      <div className="flex justify-end my-20">
        <div className='w-ful sm:w-[450px]'>
          <CartTotal />
          <div className='flex justify-end items-center text-[18px] mt-3 '>
            <button onClick={()=>navigate('/placeorder')} className='bg-black px-5 py-1 mt-3 text-white hover:opacity-[0.7]'>Proceed to checkout</button>
          </div>
        </div>
      </div> : 
      <div className='flex flex-col gap-4 justify-center items-center  '> 
        <img className='w-32 h-32 mt-8 ' src={assets.emptyCart} alt="empty cart" />
        <h1 className='text-[15px]'> Your Cart is Empty</h1>
      </div>

      }
      </div> 
     
    </div>
  )
}

export default Cart