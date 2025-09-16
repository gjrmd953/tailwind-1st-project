import React from 'react'
import Container from './Container'
import servicOne from "../assets/servic one.png"
import servicTwo from "../assets/servic two.png"
import servicThree from "../assets/servic three.png"

const Servic = () => {
  return (
    <div className='py-[58px]'>
        <Container>
            <div className="">
                <h3 className='font-NT text-primary text-center px-[330px] pt-[20px] pb-[64px]'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse tincidunt sagittis eros. Quisque quis euismod lorem.
                </h3>
            </div>

            <div className="flex justify-between">
                <div className="w-1/3">
                  <div className="px-[49px]">
                    <img className='w-full items-center' src={servicOne} alt="" />
                  </div>
                  <h3 className='text-center font-NT font-bold text-[20px] text-primary mt-[24px]'>
                    Full name
                  </h3>
                  <h4 className='text-center font-NT text-secondary text-[18px] pb-[16px]'>
                    Job title
                  </h4>
                  <p className='text-center font-NT text-primary px-[20px]'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                  </p>
                </div>

                <div className="w-1/3">
                  <div className="px-[49px]">
                    <img className='w-full items-center' src={servicTwo} alt="" />
                  </div>
                  <h3 className='text-center font-NT font-bold text-[20px] text-primary mt-[24px]'>
                    Full name
                  </h3>
                  <h4 className='text-center font-NT text-secondary text-[18px] pb-[16px]'>
                    Job title
                  </h4>
                  <p className='text-center font-NT text-primary px-[20px]'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                  </p>
                </div>

                <div className="w-1/3">
                  <div className="px-[49px]">
                    <img className='w-full items-center' src={servicThree} alt="" />
                  </div>
                  <h3 className='text-center font-NT font-bold text-[20px] text-primary mt-[24px]'>
                    Full name
                  </h3>
                  <h4 className='text-center font-NT text-secondary text-[18px] pb-[16px]'>
                    Job title
                  </h4>
                  <p className='text-center font-NT text-primary px-[20px]'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                  </p>
                </div>
            </div>

        </Container>
    </div>
  )
}

export default Servic