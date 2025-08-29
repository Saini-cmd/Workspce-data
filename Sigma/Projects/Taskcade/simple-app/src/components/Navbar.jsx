import React from 'react'

const Navbar = () => {
    return (
        <div className='flex justify-around items-center p-2 bg-indigo-600'>

            <div className='text-2xl text-white font-semibold cursor-pointer'>Taskcade</div>

            <div className='flex gap-5 text-white font-semibold'>

                <div className='p-2 rounded-lg cursor-pointer hover:bg-indigo-800'>Home</div>

                <div className='p-2 rounded-lg cursor-pointer hover:bg-indigo-800'>About</div>

            </div>

        </div>
    )
}

export default Navbar
