import React from 'react'
import Title from '../Components/Title';
import { assets } from '../assets/assets';
import NewsletterBox from '../Components/NewsletterBox';



const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8  border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>

      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.heroimg} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>This project focuses on creating an efficient and user-friendly e-commerce system for managing and purchasing stationery items. It aims to streamline the order process for customers while offering robust management tools for administrators
        </p>
        <b className='text-gray-800'>Our Mission</b>
        <p>At Canara School Book Centre, our mission is to provide high-quality school stationery and supplies at affordable prices, ensuring every student has access to the tools they need to succeed. We strive to deliver convenience and a seamless shopping experience, both online and offline, for students, parents, and educators alike</p>

        </div>

      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>

      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'> Our commitment to quality ensures that every product we offer meets the highest standards, making learning and creating a joy.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'> Enjoy a seamless shopping experience with user-friendly navigation and secure payment options</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'> Your satisfaction is our top priority—we’re here to help every step of the way.</p>

        </div>

      </div>
      <NewsletterBox/>
      
    </div>
  )
}

export default About
