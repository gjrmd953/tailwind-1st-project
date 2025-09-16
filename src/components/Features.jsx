import React from 'react'
import Container from './Container'
import featuresImgOne from "../assets/features one.png"
import featuresImgTwo from "../assets/features two.png"
import featuresImgThree from "../assets/features three.png"

const Features = () => {
  return (
    <div className='py-[60px]'>
        <Container>
           <div className="flex">
            <div className="w-1/2 pl-[120px]">
                <h3 className='font-NT font-bold text-[24px] text-primary pt-[24px] pb-[16px]'>
                    Features section
                </h3>
                <p className='font-NT text-[14px] text-primary pb-[24px] pr-[80px]'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse tincidunt sagittis eros. Quisque quis euismod lorem. Etiam sodales ac felis id interdum.
                </p>
                <div className="">
                    <a className='font-NT text-[14px] py-3 px-6 text-primary bg-[#e0e3e7] hover:text-white hover:bg-primary duration-100 ease-in-out' href="#">Learn more</a>
                </div>
            </div>
            <div className="w-1/2 pr-[120px]">
                 <div className="flex items-center space-x-[24px]">
                    <img className='w-[80px]' src={featuresImgOne} alt="" />
                    <p className='font-NT text-[14px] text-primary'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse tincidunt sagittis eros.
                    </p>
                 </div>

                 <div className="flex items-center space-x-[24px] py-[16px]">
                    <img className='w-[80px]' src={featuresImgTwo} alt="" />
                    <p className='font-NT text-[14px] text-primary'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse tincidunt sagittis eros.
                    </p>
                 </div>

                 <div className="flex items-center space-x-[24px]">
                    <img className='w-[80px]' src={featuresImgThree} alt="" />
                    <p className='font-NT text-[14px] text-primary'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse tincidunt sagittis eros.
                    </p>
                 </div>
                 <div className=""></div>
            </div>
           </div>
        </Container>
    </div>
  )
}

export default Features