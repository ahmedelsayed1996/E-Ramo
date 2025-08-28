import Image from 'next/image'
import React from 'react'

function Banner() {
  return (
    <>
      <div className="overflow-hidden relative w-full h-[902px] max-sm:h-auto max-sm:min-h-[600px] bg-white">
        <div className="flex flex-col">
          <div className="flex relative flex-col items-end px-20 pt-60 pb-36 w-full min-h-[900px] max-md:px-5 max-md:py-24 max-md:max-w-full">
            <Image src="/assets/hero-banner.png" fill={true} alt="hero-banner" />
            <div className="absolute z-10 left-[130px] top-[350px] max-md:inset-x-10 max-md:w-auto max-sm:inset-x-5 max-sm:top-[100px]">
              <div
                className="mb-5 text-8xl font-bold leading-[86.85px] w-[874px] max-md:w-full max-md:text-6xl max-sm:text-4xl"
              >
                <div className="text-6xl text-white max-md:text-5xl max-sm:text-4xl">
                  e-RAMO Agency For
                </div>
                <div className="text-7xl text-yellow-500 max-md:text-6xl max-sm:text-4xl">
                  Digital Solutions |
                </div>
              </div>
              <div
                className="mb-8 text-xl leading-9 text-white w-[710px] max-md:w-full max-md:text-lg max-sm:text-base"
              >
                Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis
                ullamco cillum dolor.Voluptate exercitation incididunt aliquip
                deserunt.
              </div>
              <div className="flex justify-center items-center h-14 rounded-2xl cursor-pointer w-[248px] max-sm:h-12 max-sm:w-[200px]">
                <div
                  className="text-2xl leading-9 text-white max-sm:text-lg bg-gradient-to-r from-[#594D1C] to-[#BEA036] shadow-2xl py-3 px-10 rounded-xl"
                >
                  GET START
                </div>
              </div>
            </div>
            {/* <div className="flex absolute bottom-40 gap-5 right-[356px] max-sm:right-5 max-sm:bottom-10">
              <div className="h-3.5 bg-white shadow-sm w-[76px] max-sm:h-2.5 max-sm:w-[50px]" />
              <div className="h-3.5 bg-white shadow-sm w-[76px] max-sm:h-2.5 max-sm:w-[50px]" />
              <div className="h-3.5 bg-white shadow-sm w-[76px] max-sm:h-2.5 max-sm:w-[50px]" />
            </div> */}
          </div>
        </div>
      </div>

    </>
  )
}

export default Banner
