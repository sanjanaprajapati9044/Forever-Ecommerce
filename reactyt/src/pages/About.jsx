import React from 'react'
import Title from '../components/Title'
import NewsLetterBox from '../components/NewsLetterBox'
import aboutHero from '../assets/aboutHero.png'
const About = () => {
  return (
    <>
    <div className='text-2xl text-center pt-8 border-t'>
      <Title text1={'ABOUT'} text2={'US'} />
    </div>
    <div className='my-10 flex  flex-col md:flex-col items-center gap-16'>
       
       <div className='flex w-full justify-evenly'>
          <img className='w-full md:max-w-[450px]' src={aboutHero} alt="" /> 
          <div className="flex flex-col justify-center  gap-6 md:w-2/4 text-gray-600">
            <p>Forever is born out of a passion for innovation and a desire to revolutionize the way people shop online .Our journey began with a simple ides:to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.</p>
            <p className='mt-4 mb-4'>Since our inception, we've worked tirelessly to curate a diverse selction of high-quality products that cater to taste and preference.From fashion and beauty to electronics and home, we offer an extensive collection soorced from trusted brands and suppliers </p>
            <b >Our Mission</b>
            <p className='mt-2 mb-4'>Our Mission is to empower customers with choice, convenience, and confidence. We're ddedicated to providing a seamless shopping experience that exceeds expectations. from browsing and ordering to delivery and beyond.</p>
          </div>
       </div>
       <div className="">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
       </div>

       <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Quality Assurance:</b>
            <p className='txt-gray-600'>We meticulously select and vet each product to ensure it meets our sringnet quality standards.</p>
          </div>
          <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Convenience:</b>
            <p className='text-gray-600'>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
          </div>
          <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Exceptional Customer Service:</b>
            <p className='text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satifaction is our top priority.</p>
          </div>
       </div>
      <div className="w-full">
        <NewsLetterBox/>
      </div>
    </div>
    </>
  )
}

export default About