import Image from 'next/image'
import React from 'react'

function News() {
    return (
        <div className='-mt-14 w-full px-32'>
            <h2 className='text-[#8A7529] text-6xl text-center'>Latest NEWS</h2>
            <div className='flex mt-10'>
                <div className='w-1/2'>
                    <Image src="/assets/news.jpg" width={650} height={350} alt='' />
                    <div className='flex justify-between'>

                        <p className='text-[#8A7529]'>Development</p>
                        <p>27/08/2025</p>
                    </div>
                    <h2 className='text-[#8A7529] text-4xl'>User folw solution</h2>
                    <p>At Collax we specialize in designing, building, shipping and scaling beautifu. At Collax we specialize in designing, building, shipping and scaling beautif</p>
                </div>
                <div className='w-1/2 ml-5 border-l-2 flex'>
                    <div className='w-[40%] ps-3'>
                        <Image src="/assets/post.jpg" width={200} height={100} alt='post' />
                    </div>
                    <div className='w-[59%]'>
                        <div className='flex justify-between'>

                            <p className='text-[#8A7529]'>Development</p>
                            <p>27/08/2025</p>
                        </div>
                        <h2 className='text-[#8A7529] text-4xl'>User folw solution</h2>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default News
