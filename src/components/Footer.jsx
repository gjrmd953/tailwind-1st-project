import React from 'react'
import logoImg from "../assets/logo.png"
import Container from './Container'

const Footer = () => {
  return (
    <div className='py-[64px] bg-[#F5F7FA]'>
        <Container>
            <div className="flex justify-between">
                <div className="w-[32%]">
                    <div className="ml-[130px] mt-4">
                        <img src={logoImg} alt="" />
                    </div>
                </div>
                <div className="w-[20%]">
                    <h3 className='font-NT font-bold text-[14px] text-[#212121] pb-[16px]'>
                        COMPANY
                    </h3>
                    <h4 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        How it works
                    </h4>
                    <h5 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        Pricing
                    </h5>
                    <h6 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        Demo
                    </h6>
                </div>
                <div className="w-[20%]">
                    <h2 className='font-NT font-bold text-[14px] text-[#212121] pb-[16px]'>
                        RESOURCES
                    </h2>
                    <h3 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        Blog post name goes here
                    </h3>
                    <h4 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        Blog post name goes here
                    </h4>
                    <h5 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        Blog post name goes here
                    </h5>
                    <h6 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        See all resources
                    </h6>
                </div>
                <div className="w-[20%]">
                    <h3 className='font-NT font-bold text-[14px] text-[#212121] pb-[16px]'>
                        ABOUT
                    </h3>
                    <h4 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        Terms & Conditions
                    </h4>
                    <h5 className='font-NT text-[14px] text-[#212121] pb-[8px] cursor-pointer'>
                        Privacy Policy
                    </h5>
                </div>
            </div>

            <div className=" text-center font-NT text-[14px] text-[#333333] py-4">
                Copyright © 2022 Company name
            </div>

        </Container>
    </div>
  )
}

export default Footer