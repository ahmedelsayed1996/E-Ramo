import Image from 'next/image'
import React from 'react'

function Contact() {
    return (
        <>
        <div className='relative -mt-64'>
            <Image src="/assets/success.png" width={1500} height={700} alt="" className='' />
        </div>
        <div className='relative'>
            <Image src="/assets/we-deploy.png" width={1500} height={700} alt="" className='' />
        </div>
        </>
    )
}

export default Contact
