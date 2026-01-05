import React from 'react'
import 'remixicon/fonts/remixicon.css'


const Facilities = (props) => {
  return (
    <div className='mb-15 flex flex-col gap-2 items-center h-30 w-60 '>
      <div className='bg-gray-100 h-10 w-10 flex justify-center rounded-full items-center mt-1 text-xl'>
        {props.icon}
      </div>
      <div className='flex flex-col'>
        <h1 className='text-black font-bold text-base flex items-center justify-center'>{props.facility}</h1>
        <h3 className='px-3 text-gray-600 text-center text-sm'>{props.description}</h3>
      </div>
 
    </div>
  )
}

export default Facilities
