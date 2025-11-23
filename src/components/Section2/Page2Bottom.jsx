import React from 'react'
import 'remixicon/fonts/remixicon.css'
import TourCard from './TourCard'



const Page2Bottom = (props) => {
    return (
        <div  className='px-16 h-[60vh] w-full bg-white flex flex-nowrap flex-col '>
            <h1 className='text-5xl'>Choose your tour</h1>
            <div id='card' className='overflow-x-auto shrink-0 flex flex-row gap-7 justify-around'>
                {props.tours.map(function(tour, index){
                    return <TourCard key={index} img={tour.img} rating={tour.rating} topic={tour.topic} price={tour.price} />
                })}
            </div>
        </div>
    )
}

export default Page2Bottom
