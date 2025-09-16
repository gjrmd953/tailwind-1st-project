import React from 'react'
import Container from './Container'

const Get = () => {
    return (
        <div className='py-[60px]'>
            <Container>
                <div className="text-center">
                    <h2 className='font-NT font-bold text-[32px] text-primary pb-[16px]'>
                        Get in touch
                    </h2>
                    <p className="font-NT text-[18px] text-primary">
                        Let us know how we can help
                    </p>
                </div>

                <form className="flex flex-col items-center space-y-4">

                    <div className="w-full max-w-xl">
                        <label htmlFor="name" className="block mb-1 font-medium">Name</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Your full name"
                            className="w-full py-2 px-3 border-2 border-secondary rounded-md"
                        />
                    </div>

                    <div className="w-full max-w-xl">
                        <label htmlFor="email" className="block mb-1 font-medium">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="me@company.com"
                            className="w-full py-2 px-3 border-2 border-secondary rounded-md"
                        />
                    </div>

                    <div className="w-full max-w-xl">
                        <label htmlFor="message" className="block mb-1 font-medium">Message</label>
                        <textarea
                            id="message"
                            placeholder="Your message..."
                            className="w-full h-40 py-2 px-3 border-2 border-secondary rounded-md"
                        ></textarea>
                    </div>

                    <div className="w-full max-w-xl">
                        <h2 className='w-full py-2 px-3 border-2 border-secondary rounded-md text-center font-NT text-primary hover:text-white hover:bg-primary duration-100 ease-in-out cursor-pointer'>
                            Send message
                        </h2>
                    </div>
                </form>

            </Container>
        </div>
    )
}

export default Get 