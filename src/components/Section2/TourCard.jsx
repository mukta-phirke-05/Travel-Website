import React from 'react'
import TourCardContent from './TourCardContent'

const TourCard = (props) => {
  return (
    <div>
      <div className='border-2 border-gray-100 shadow-2xs mt-10 shrink-0 rounded-2xl h-[38vh] px-0 w-[27vh] bg-white'>
        <div className='relative overflow-hidden rounded-2xl h-[29vh] '>
          <img className='h-full object-cover w-full rounded-2xl' src={props.img} alt="" />
          <button className='absolute bg-gray-400 top-3 right-3 text-sm flex items-center gap-1 rounded-2xl h-6 w-13 justify-center text-white'>{props.rating}
            <i className="ri-star-fill"></i>
          </button>
        </div>
        <TourCardContent topic={props.topic} price={props.price}/>
      </div>
    </div>
  )
}

export default TourCard
