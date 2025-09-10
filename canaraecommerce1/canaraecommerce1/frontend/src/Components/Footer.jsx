import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.LOGOimg} className='mb-5 w-32' alt=''/>
            <p className='w-full md:w-1/2 text-gray-600'>
            Thank you for visiting Canara School Book Centre!  
            </p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+1-212-456-984</li>
                <li>contact@canaraschoolbookcenter.com</li>
                
            </ul>
        </div>

      </div>

      <div>
        <hr/>
        <p className='py-5 text-sm text-center'>Copyright 2025@ canara.com -All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
