

import React from 'react'
import { assets } from '../assets/assets'
import { useContext, useRef } from 'react'
import { AppContext } from '../context/AppContext'

const Hero = () => {
    const {setSearchFilter,setIsSearched}= useContext(AppContext)
    const titleRef = useRef(null)
    const locationRef = useRef(null)

   
    const onSearch = () => {

   setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value
   })

   setIsSearched(true)

   console.log({
      title: titleRef.current.value,
      location: locationRef.current.value
   })
}
  return (
    <div className='container 2xl:px-20 mx-auto my-10'>

      <div className='bg-gradient-to-r from-purple-800 to-purple-950 text-white py-16 text-center rounded-xl'>

        <h2 className='text-4xl font-bold mb-4'>
          Over 10,000+ jobs to apply
        </h2>

        <p className='mb-8 max-w-xl mx-auto'>
          Your Next Big Career Move Starts Right Here - Explore the Best Job Opportunities and Take the First Step Toward Your Future!
        </p>

        <div className='flex flex-col md:flex-row gap-4 justify-center items-center bg-white rounded-lg p-2 max-w-2xl mx-auto'>

          <div className='flex items-center gap-2 w-full'>
            <img src={assets.search_icon} alt="" />
            <input
              type="text"
              placeholder='Search for jobs'
              className='max-sm:text-xs p-2 rounded outline-none w-full text-black'
              ref={titleRef}
            />
          </div>

          <div className='flex items-center gap-2 w-full'>
            <img src={assets.search_icon} alt="" />
            <input
              type="text"
              placeholder='Location'
              className='max-sm:text-xs p-2 rounded outline-none w-full text-black'
              ref={locationRef}
            />
          </div>

          <button onClick={onSearch} className='bg-blue-600 text-white px-6 py-2 rounded-lg'>
            Search
          </button>

        </div>

      </div>
      <div className='border border-gray-300 shadow-md mx-2 mt-5 p-6 rounded-lg'>
  <div className='flex justify-center gap-10 lg:gap-16 flex-wrap'>
    <p className='font-medium'>Trusted by</p>

    <img className='h-6' src={assets.microsoft_logo} alt="" />
    <img className='h-6' src={assets.walmart_logo} alt="" />
    <img className='h-6' src={assets.accenture_logo} alt="" />
    <img className='h-6' src={assets.amazon_logo} alt="" />
    <img className='h-6' src={assets.samsung_logo} alt="" />
    <img className='h-6' src={assets.adobe_logo} alt="" />
  </div>
</div>

    </div>
  )
}

export default Hero