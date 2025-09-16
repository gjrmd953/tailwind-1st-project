import React from 'react'
import Container from './Container'
import banImg from "../assets/banner.png"

const Banner = () => {
  return (
    <div className='py-[55px]'>
        <Container>
            <div className="flex justify-between">
                <div className="w-[48%]">
                    <h2 className='font-bold font-NT text-[60px] text-primary py-[23px]'>
                        Title Copy Goes Here Be Awesome
                    </h2>
                    <p className='font-NT text-[20px] text-secondary'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
                    </p>
                    <div className="pt-[52px]">
                        <a className='py-3 px-6 font-NT text-primary bg-[#e0e3e7] hover:text-white hover:bg-primary duration-100 ease-in-out' href="#">
                            GET STARTED
                        </a>
                    </div>
                </div>
                <div className="w-[48%]">
                    <div className="">
                        <img className='w-full' src={banImg} alt="" />
                    </div>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Banner