import React from 'react'
import Title from '../components/Title'
import contact from '../assets/contact.jpg'
const Contact = () => {
  return (
    <>
    <div className="">
      <Title text1={'CONTACT'} text2={'US'} />
    </div>
    <div className="my-10 flex flex-col justify-start md:flex-row gap-10 mb-28 ">
      <img className='w-full md:max-w-[480px]' src={contact} alt="" />
      <div className="flex flex-col justify-start ">
        <p className='text-[12px] mb-3 '>Our Store</p>
        <p className='text-[12px] mb-3 '>54709 Willms Station<br/>Suite 350, Washigton, USA</p>
        <p className='text-[12px] mb-3 '>Tel:(415)555-0132<br/>Email:admin@forever.com</p>
        <p className='text-[12px] mb-3 '>Careers at Forever</p>
        <p className='text-[12px] mb-3 '>Learn more about out teams and job openings.</p>
        <button className='py-2 px-3 border rounded w-48 md:w-48'>Explore Jobs</button>
      </div>
      
    </div>

    </>
  )
}

export default Contact