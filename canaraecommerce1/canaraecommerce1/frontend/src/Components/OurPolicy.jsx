import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700'>
      <div>
        <img  src={assets.exchangeicon} className='w-12 m-auto mb-5' alt=''/>
        <p className='font-semibold'>Easy Exchange Policy</p>    

      </div>

      <div>
        <img  src={assets.qualityicon} className='w-12 m-auto mb-5' alt=''/>
        <p className='font-semibold'>Return Policy</p>    

      </div>

      <div>
        <img  src={assets.supporticon} className='w-12 m-auto mb-5' alt=''/>
        <p className='font-semibold'>Customer support</p>    

      </div>
    </div>
  )
}

export default OurPolicy
