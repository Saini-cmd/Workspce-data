import React from 'react'

const Button = ({ text, action, current = 'default' }) => {
  return (
    <button disabled={current.length <= 3} className='flex justify-center items-center px-3 py-1.5 rounded-lg text-white font-semibold bg-indigo-500 cursor-pointer' onClick={action}>

      {text}

    </button>
  )
}

export default Button
