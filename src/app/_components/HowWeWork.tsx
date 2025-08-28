import Image from 'next/image'
import React from 'react'

function HowWeWork() {
    return (
        <div className='py-20 text-center'>
            <h2 className='text-[#8A7529] text-6xl'>HOW WE WORK ?</h2>
            <p>Let us give you some hints about how we work in e-RAMO with any client.</p>
            <Image src="/assets/type-work.png" width={1500} height={600} alt='Banner' className='-mt-14' />
            
        </div>
    )
}

export default HowWeWork
