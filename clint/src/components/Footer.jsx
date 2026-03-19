import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='container px-4 2xl:px-20 mx-auto py-8 flex items-center justify-between'>
        
        {/* Logo */}
        <img src={assets.logo} alt="logo" />

        {/* Copyright */}
        <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>
          Copyright @greatestack.dev | All rights reserved
        </p>

        {/* Social Icons */}
        <div className='flex gap-2.5'>
            <img width={38} src={assets.facebook_icon} alt="facebook" />
            <img width={38} src={assets.twitter_icon} alt="twitter" />
            <img width={38} src={assets.instagram_icon} alt="instagram" />
        </div>

    </div>
  )
}

export default Footer