import React from 'react'

const Button = (props) => {
    return (
        <div className={`flex justify-center items-center w-full h-full rounded-full text-lg cursor-pointer ${props.name == '=' ? 'col-span-2 text-xl text-white bg-[#9588cc] hover:bg-[#846fbc]' : 'hover:bg-[#f2f2fb]'} transition-all duration-200`}>
            {props.name}
        </div>
    )
}

export default Button