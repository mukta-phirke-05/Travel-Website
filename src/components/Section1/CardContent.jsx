import React from 'react'

const CardContent = () => {
    return (
        <div>
            <div className='flex flex-col justify-around'>
                <h1 className='leading-tight text-8xl flex items-center'>Explore the Sights <br /> of the Azore</h1>
                <h3 className='text-2xl '>A place where nature and adventure unite</h3>
            </div>
            <div className='mt-7 flex flex-col items-start'>
                <button className='text-sm px-15 py-3 text-center bg-white rounded-full text-black'>Book Now</button>
            </div>
        </div>
    )
}

export default CardContent
