import React from 'react'
import toast, { Toaster } from 'react-hot-toast';

const Card = ({ form, setform, passwordList, setpasswordList, deleteData, editData }) => {

    const copyValue = (text, num) => {
        const values = { 1: 'Username', 2: 'Password' }
        toast.success(`${values[num]} copied to clipboard!`)
        navigator.clipboard.writeText(text)
    }

    return (

        <div className="flex bg-white w-full h-fit p-4 rounded-2xl">

            <Toaster />

            <div className='flex flex-col gap-2 w-[80%] text-sm'>

                <div className='flex items-center gap-2'>
                    <span className='font-semibold'>Website URL : </span>
                    <a href={form.website} target='_blank' className='w-[60%] text-blue-700 hover:text-blue-500 underline truncate'>{form.website}</a>
                </div>

                <div className='flex items-center gap-2'>
                    <span className='font-semibold'>Username : </span>
                    <span className=''>{form.username}</span>
                    <img src="../../copy.svg" alt="Copy" onClick={() => { copyValue(form.username, 1) }} className='w-[30px] p-[5px] rounded-[8px] hover:bg-green-200 cursor-pointer' />
                </div>

                <div className='flex items-center gap-2'>
                    <span className='font-semibold'>Password : </span>
                    <span>{form.password}</span>
                    <img src="../../copy.svg" alt="Copy" onClick={() => { copyValue(form.password, 2) }} className='w-[30px] p-[5px] rounded-[8px] hover:bg-green-200 cursor-pointer' />
                </div>

            </div>

            <div className='flex flex-col justify-center gap-4 mx-auto'>

                <div className='flex justify-center items-center w-10 h-10 bg-green-500 rounded-xl cursor-pointer group'>
                    <img src="../../edit.svg" alt="Edit" onClick={() => { editData(form.ID) }} className='w-[20px] group-hover:invert' />
                </div>

                <div className='flex justify-center items-center w-10 h-10 bg-green-500 rounded-xl cursor-pointer group'>
                    <img src="../../delete.svg" alt="Delete" onClick={() => { deleteData(form.ID) }} className='w-[20px] group-hover:invert' />
                </div>

            </div>

        </div>

    )
}

export default Card
