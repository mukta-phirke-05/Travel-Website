import React from 'react'

const Arrow = () => {
  return (
    <div>
      <div className= 'text-xl mt-6 flex flex-row h-5 w-10 justify-between items-center gap-5'>
                <div className='px-3 py-2 bg-white text-black rounded-full flex '>
                    <i className="ri-arrow-left-line"></i>
                </div >
                <div className='px-3 py-2 bg-white text-black rounded-full flex '>
                    <i className="ri-arrow-right-line"></i>
                </div>
            </div>
    </div>
  )
}

export default Arrow
