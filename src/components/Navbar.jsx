import React from 'react'
import Container from './Container'
import logoImg from "../assets/logo.png"

const Navbar = () => {
  return (
    <div className='sticky top-0 right-0 bg-[#F5F7FA]'>
        <Container>
            <div className="flex items-center py-[18px] ">
                <div className="w-1/2">
                  <div className="cursor-pointer pl-2">
                    <img src={logoImg} alt="" />
                  </div>
                </div>
                <div className="w-1/2">
                <ul className='flex justify-end space-x-[32px] pr-2'>
                   <li 
                    className='font-NT text-[14px] text-primary hover:text-white p-2 capitalize hover:bg-primary duration-100 ease-in-out cursor-pointer'>
                    home
                  </li>
                  <li 
                     className='font-NT text-[14px] text-primary hover:text-white p-2 hover:bg-primary duration-100 ease-in-out cursor-pointer'>
                     About
                  </li>
                  <li 
                     className='font-NT text-[14px] text-primary hover:text-white p-2 capitalize hover:bg-primary duration-100 ease-in-out cursor-pointer'>
                      Features
                   </li>
                  <li 
                     className='font-NT text-[14px] text-primary hover:text-white p-2 capitalize hover:bg-primary duration-100 ease-in-out cursor-pointer'>
                      Pricing
                    </li>
                  <li 
                     className='font-NT text-[14px] text-primary bg-[#e0e3e7] hover:text-white p-2 hover:bg-primary duration-100 ease-in-out cursor-pointer uppercase'>GET STARTED
                    </li>
                </ul>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Navbar