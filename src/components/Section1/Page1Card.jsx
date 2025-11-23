import React from 'react'
import 'remixicon/fonts/remixicon.css'
import CardContent from './CardContent'
import Arrow from './Arrow'

const Page1Card = () => {
    return (
        <div className='px-25 py-20 flex flex-col justify-between absolute top-0 left-0 h-full w-full text-white'>
            <CardContent />
            <Arrow />
        </div>
    )
}

export default Page1Card
