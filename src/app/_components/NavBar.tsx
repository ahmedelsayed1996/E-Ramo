import React from 'react'

function NavBar() {
  return (
    <div className=" w-full bg-gradient-to-r from-[#594D1C] to-[#BEA036] shadow-sm ">
      <div className="flex relative justify-between items-center px-20 py-0 w-full h-[58px] top-[bar] max-sm:flex-col max-sm:gap-2.5 max-sm:px-5 max-sm:py-2.5 max-sm:h-auto">
        <div className="flex gap-2.5 items-center max-sm:flex-wrap max-sm:justify-center">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/0d3b4d34cb76ea995ff96747c7ca74d610b6fd9d?width=27"
            alt="Group"
            className="w-3.5 h-[27px]"
          />
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/33e6118ca7994e21e93a12b77d30c343c9e92a9e?width=52"
            alt="whatsapp-cdr-logos-icons-circle-black-and-white-symbol-text-brand-line 1"
            className="h-[26px] w-[26px]"
          />
          <div>
          </div>
          <div
            layer-name="Call Us : +2 - 01011559674"
            className="text-xl font-bold leading-9 text-white uppercase max-sm:text-base"
          >
            Call Us : +2 - 01011559674
          </div>
          <div
            layer-name="| CONTACT US"
            className="text-xl leading-9 text-center text-white max-sm:text-base"
          >
            | CONTACT US
          </div>
        </div>
        <div className="relative">
          <div className="relative h-7 w-[489px] max-sm:w-[280px]">
            <input
              type="text"
              className="bg-white rounded-md border-white border-solid shadow-sm border-[14px] size-full"
            />
            <div className="flex absolute top-0 right-0 justify-center items-center h-7 bg-[#757007] rounded-e-md w-[70px]">
              <div>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.41229 14.8246C3.32513 14.8246 0 11.4995 0 7.41229C0 3.32513 3.32513 0 7.41229 0C11.4995 0 14.8246 3.32513 14.8246 7.41229C14.8246 11.4995 11.4995 14.8246 7.41229 14.8246ZM7.41229 1.40517C4.09995 1.40517 1.40517 4.09995 1.40517 7.41229C1.40517 10.7246 4.09995 13.4194 7.41229 13.4194C10.7246 13.4194 13.4194 10.7246 13.4194 7.41229C13.4194 4.09995 10.7246 1.40517 7.41229 1.40517ZM17.7805 17.7942C18.0548 17.5198 18.0548 17.0749 17.7805 16.8006L14.6364 13.6565C14.362 13.3821 13.9171 13.3821 13.6428 13.6565C13.3684 13.9309 13.3684 14.3758 13.6428 14.6501L16.7868 17.7942C16.924 17.9314 17.1039 18 17.2837 18C17.4635 18 17.6433 17.9314 17.7805 17.7942Z" fill="white" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavBar
