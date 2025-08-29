import React from 'react'

const Footer = () => {
    return (

        <div className='flex justify-center items-center absolute bottom-0 w-screen p-3 text-white text-xl font-semibold bg-slate-800'>

            <div className='pr-3 border-r-2'>
                <span className='text-green-500'>&lt;</span>
                Pass
                <span className='text-green-500'>IQ/</span>
                <span className='text-green-500'>&gt;</span>
            </div>

            <div class="flex items-center pl-3 text-[16px]">
                Made with <span class="px-1 text-red-500 text-xl">♥</span> by Me
            </div>

        </div>

    )
}

export default Footer
