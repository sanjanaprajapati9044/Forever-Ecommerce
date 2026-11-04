import React, { useContext } from 'react'
import { useState,useEffect } from 'react';
import {ShopContext} from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';
import Product from '../pages/Product';

const LatestCollection = () => {
    const {products} = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(()=>{
        const sortedProduct = [...products].sort((a, b)=> b.date - a.date)
        setLatestProducts(sortedProduct.slice(0,10));
    },[products])
  return (
    <div className='my-10'>
      <div className='text-center py-8 ext-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTIONS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed natus aperiam, temporibus nostrum quo sit nemo nihil.
        </p> 
      </div>
      {/* Rendering Products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latestProducts.map((item, index)=>{
            return <ProductItem key={index} id={item._id} image={item.image[0]} name={item.name} price={item.price} />
          })
        }
      </div>
    </div>
  )
}

export default LatestCollection