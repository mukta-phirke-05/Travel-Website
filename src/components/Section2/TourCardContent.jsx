import React from 'react'

const TourCardContent = (props) => {
  return (
  
    <div>
      <div className='flex flex-row justify-between items-center'>
                    <div className='mt-3 px-3 flex flex-col gap-1'>
                        <h1 className='font-bold text-sm text-gray-800'>{props.topic}</h1>
                        <h3 className='font-bold tracking-normal'>${props.price}<span className='text-gray-600 text-xs tracking-tight'>/person</span></h3>
                    </div>
                    <div className='mr-2 mt-4 px-1 py-0 bg-black text-white rounded-full flex '>
                        <i className="ri-arrow-right-line"></i>
                    </div>
                </div>
    </div>
  )
}

export default TourCardContent
