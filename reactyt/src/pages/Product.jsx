import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import {assets} from '../assets/assets.js'
import RelatedProducts from '../components/RelatedProducts.jsx';
const Product = () => {
  const {productId} = useParams();
  const {products, currency, addToCart}  = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const fetchProductData = async() =>{
    products.map((item)=>{
      if (item._id === productId){
        setProductData(item)
        setImage(item.image[0])
        return null;
      }
    })
    
  }

  useEffect(()=>{
   fetchProductData();
  },[productId])

  return productData ? (
  <div className="border-t pt-10 transition-opacity ease-in h-full w-full justify-between duration-500 opacity-100">
    {/* Product Data */}
    <div className="flex  items-center h-full justify-evenly gap-12 sm:gap-12 flex-col sm:flex-row mb-4">
     {/* Product Images */}
      <div className=" flex flex-col-reverse gap-3  h-96 sm:flex-row">
        <div className="flex flex-col w-16 h-96 overflow-hidden ] ">
          {
            productData.image.map((item, index)=>(
              <img onClick={()=>setImage(item)} src={item} key={index} className='w-[24%] sm:w-full  md:w-96 sm:mb-3 flex-shrink-0 cursor-pointer' alt=""/>
            ))
          }
        </div>
        <div className="w-64 md:w-64 h-full md:h[510px] flex  items-center sm:w-[80%] ">
          <img className='h-full object-cover ' src={image} alt="" />
        </div>
      </div>
      {/* ----------Product Info-------- */}
      <div className="w-64 auto md:w-96">
        <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
        <div className='flex items-center gap-1 mt-2'>
          <img src={assets.star_icon} alt="" className='w-3' />
          <img src={assets.star_icon} alt="" className='w-3' />
          <img src={assets.star_icon} alt="" className='w-3' />
          <img src={assets.star_icon} alt="" className='w-3' />
          <img src={assets.star_icon} alt="" className='w-3' />
          <img src={assets.star_dull_icon} alt="" className='w-2 ' />
          <p className='pl-2'>(122)</p>  
        </div>
        <p className='mt-5 text-2xl font-[600]'>{currency}{productData.price}</p>
        <p className='mt-3'>A light-weight usually knitted,pullover shirt, close-fitting and with a round neckline and short sleevs,worn as a undershirt 0r outer garment.</p>
        <div className='mt-3'>
          <p className='mb-2 font-bold'>Select size</p>
          <div className='flex gap-4'>
            {
              productData.sizes.map((item, index)=>(
                <button onClick={()=>setSize(item)} className={` px-4 py-2 bg-gray-100 ${item === size ? 'border' : ''} `} key={index}>{item}</button>
              ))
            }
          </div>
          <button onClick={()=>addToCart(productData._id,size)} className='bg-black px-5 py-2 mt-3 text-white hover:opacity-[0.7]  '>Add to Cart</button>
          <hr className='mt-8 ' />
          <p className='text-[13px] m-[20x]'>100% Original product.Cash on delivery is available on this product. Easy return and exchange policy within 7 days.</p>
        </div>
      </div>
    </div>

    {/*----------- product description Reveiws -------------- */}

    <div className= "w-full  p-5" >
      <p><span className='border px-4 py-1 font-[600] mr-[10px] border-b-0'>Description</span><span className='border px-4 py-1 border-b-0'>Reveiws</span></p>
      <p className='mt-1 p-4 border-t text-[15px] border-l border-r'>E-commerce, or electronic commerce, is the buying and selling of goods and services over the internet using digital devices like computers and smartphones. It replaces traditional physical stores with virtual platforms, allowing users to browse products, make electronic payments, and complete transactions online. </p>
      <p className='border-b text-[15px] border-l border-r pl-3 pb-3'>This industry offers major benefits for both buyers and sellers, including global reach, 24/7 availability, and lower operating costs compared to brick-and-mortar locations.</p>
    </div>
    {/* --------------- Display Related Products        --------- */}
    <div className="">
      <RelatedProducts  category={productData.category}  subCategory={productData.subCategory}  />
    </div>
  </div>
  ):<div className="opacity-0"></div>
  
}

export default Product