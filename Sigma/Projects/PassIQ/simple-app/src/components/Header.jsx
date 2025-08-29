import React from 'react'

const Header = () => {
    return (

        <div className='flex justify-around items-center w-screen p-2 text-white bg-slate-800'>

            <div className='flex justify-center items-center gap-2'>
                <div className='text-xl font-semibold'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>IQ/</span>
                    <span className='text-green-500'>&gt;</span>
                </div>
            </div>

            <a href="https://github.com/" target='_blank'>
                <div className='flex justify-center items-center gap-1 p-1 pr-1.5 rounded-full bg-green-600 hover:bg-green-500 text-[14px] font-semibold'>
                    <img src="../../github.svg" alt="Github" className='w-[25px] invert' />
                    <span>GitHub</span>
                </div>
            </a>

        </div>

    )
}

export default Header
