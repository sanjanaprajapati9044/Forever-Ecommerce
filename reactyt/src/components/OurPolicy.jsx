import React from 'react'
import Title from './Title'
import exchange_icon from '../assets/exchange_icon.png'
import quality_icon from '../assets/quality_icon.jpg'
import support_icon from '../assets/support_icon.jpg'

const ourPolicy = () => {
  return (
    <div className='my-19 '>

      <Title text1={"OUR"} text2={"POLICY"}/>
     
      <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-2'>

        <div>
          <img src={exchange_icon} className="w-10 m-auto mb-5" />
          <p className='font-semibold'>Easy Exchange Policy</p>
          <p className='text-gray-400'>We offer hassle exchange policy.</p>
        </div>
        <div>
          <img src={quality_icon} className="w-14 m-auto mb-5" alt=""  />
          <p className='font-semibold'>7 Days Return Policy</p>
          <p className='text-gray-400'>We provide 7 days free return policy.</p>
        </div>
        <div>
          <img src={support_icon}  className='w-14 m-auto mb-5' alt=""  />
          <p className='font-semibold'>Best customer support</p>
          <p className="text-gray-600">We provide 24/7 customer support .</p>
        </div>
        
      </div>
    </div>
  )
}

export default ourPolicy