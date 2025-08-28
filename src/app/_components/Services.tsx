import Image from 'next/image'
import React from 'react'

function Services() {
    return (
        <div className=" w-full ">
            <div className='w-full px-84 flex flex-row gap-20 justify-between items-end'>
                <Image src="/assets/our-company.png" alt="" width={200} height={200} />
                <Image src="/assets/our-mission.png" alt="" width={200} height={200} />
                <Image src="/assets/our-vision.png" alt="" width={200} height={150} />
            </div>
            <div className='relative'>

                <Image src="/assets/moga.png" className=' absolute right-0 -top-3' alt="" width={130} height={100} />
            </div>
            <div className="flex gap-5">
                <div className="flex flex-row w-[59%] max-md:ml-0 max-md:w-full">
                    <Image src="/assets/what-we.png" alt="" width={700} height={400} />
                </div>
                <div className="flex flex-col ml-5 w-[41%] max-md:ml-0 max-md:w-full pt-10">
                    <Image src="/assets/we have.png" alt="" width={500} height={400} />
                </div>
            </div>
            <div className="flex gap-5">
                <div className="flex flex-row w-[41%] max-md:ml-0 max-md:w-full h-72 justify-end">
                    <Image src="/assets/we-award.png" alt="" width={400} height={10} />
                </div>
                <div className="flex flex-col ml-5 w-[59%] max-md:ml-0 max-md:w-full z-40">
                    <Image src="/assets/we-brand.png" alt="" width={600} height={400} />
                </div>
            </div>
        </div>
    )
}

export default Services
