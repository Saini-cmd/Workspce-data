import React from 'react'
import { useState, useEffect } from 'react';
import Card from './Card'
import { v4 as uuidv4 } from 'uuid';
import toast, { Toaster } from 'react-hot-toast';

const Manager = () => {

    const server = 'http://localhost:3000/'
    const [form, setform] = useState({ website: '', username: '', password: '', ID: '' })
    const [passwordList, setpasswordList] = useState([])
    const [view, setview] = useState(false)

    const getData = async () => {
        let req = await fetch(server)
        let data = await req.json()
        setpasswordList(data)
    }

    useEffect(() => {
        getData()
    }, [])


    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }



    const saveData = async () => {
        if (form.website.length > 5 && form.username.length > 3 && form.password.length > 3) {
            if (form.ID) {
                await fetch(server, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ID: form.ID }) })
            }

            let id = uuidv4()
            setpasswordList([...passwordList, { ...form, ID: id }])
            await fetch(server, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, ID: id }) })
            setform({ website: '', username: '', password: '', ID: '' })
            toast.success('Login details saved.')
        }

        else {
            toast.error('Please enter valid details.')
        }
    }



    const deleteData = async (id) => {
        let cnf = confirm('Are you sure to remove these login details?')

        if (cnf) {
            await fetch(server, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ID: id }) })
            setpasswordList(passwordList.filter(item => item.ID != id))
            toast.success('Login details deleted.')
        }
    }



    const editData = (id) => {
        setform(passwordList.filter(item => item.ID === id)[0])
        setpasswordList(passwordList.filter(item => item.ID !== id))
    }



    return (

        <div className='flex flex-col items-center w-full h-full'>

            <Toaster />

            <div className='flex justify-center items-center gap-2 mt-5 mb-1.5'>
                <div className='text-3xl font-semibold'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>IQ/</span>
                    <span className='text-green-500'>&gt;</span>
                </div>
            </div>

            <span>A Secure Place for Your Passwords</span>





            <div className='flex flex-col md:flex-row gap-[20px] w-[95%] h-[67%] mt-4'>

                <div className='md:w-[40%] rounded-3xl bg-white'>

                    <h1 className='w-fit px-5 py-3 text-white text-lg font-semibold bg-green-500 rounded-tl-3xl rounded-br-3xl'>New Login Details</h1>

                    <div className='flex flex-col justify-center gap-4 md:gap-6 md:h-[86%] px-6 py-4 md:py-0'>

                        <div className="flex items-center relative z-0">
                            <input value={form.website} onChange={handleChange} name='website' id='website' type="text" placeholder='' />
                            <p>Website URL</p>
                        </div>

                        <div className="flex items-center relative z-0">
                            <input value={form.username} onChange={handleChange} name='username' id='username' type="text" placeholder='' />
                            <p>Username</p>
                        </div>

                        <div className="flex items-center relative z-0">
                            <input value={form.password} onChange={handleChange} name='password' id='password' type={view ? 'text' : 'password'} placeholder='' />
                            <p>Password</p>
                            <img onClick={() => { setview(!view) }} src={view ? "../../hide.svg" : "../../see.svg"} alt="Eye" className='absolute right-2 w-[35px] p-[3px] rounded-[8px] hover:bg-green-200 cursor-pointer' />
                        </div>

                        <button onClick={() => { saveData() }} className='flex justify-center items-center gap-1 self-center w-fit px-4 py-2 text-xl font-semibold rounded-full bg-green-500 cursor-pointer group'>
                            <img src="../../save.svg" alt="Save" className='w-[35px] group-hover:invert' />
                            <span className='group-hover:text-white'>Save</span>
                        </button>

                    </div>

                </div>





                <div className='md:w-[60%] rounded-3xl bg-green-200'>

                    <h1 className='w-fit mb-3 px-5 py-3 text-white text-lg font-semibold bg-green-500 rounded-tl-3xl rounded-br-3xl'>Stored Login Details</h1>

                    {passwordList.length === 0 && <div className='flex justify-center items-center h-[300px] text-lg text-[#5A5A5A]'>No login details found. Add a new entry to get started.</div>}

                    {passwordList.length != 0 && <div className='grid grid-cols-1 md:grid-cols-2 auto-rows-max gap-3 h-[300px] px-3 pb-1 overflow-y-scroll'>

                        {passwordList.map((item, index) => {
                            return <Card key={index} form={item} setform={setform} passwordList={passwordList} setpasswordList={setpasswordList} deleteData={deleteData} editData={editData} />
                        })}

                    </div>}

                </div>

            </div>

        </div>

    )
}

export default Manager
