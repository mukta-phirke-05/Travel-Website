import React from 'react'
import 'remixicon/fonts/remixicon.css'


const Navbar = () => {
    return (
        <div className="fixed top-0 left-0 w-full flex justify-between px-6 py-3 items-center bg-gray-100 z-50">
            <div className='text-2xl font-bold '>
                <h1>island*</h1>
            </div>
            <div className='flex gap-10 text-gray-600 font-semibold'>
                <h3>Our tours</h3>
                <h3>About Us</h3>
                <h3>Booking</h3>
                <h3>FAQs</h3>
            </div>
            <div className='text-3xl text-gray-500'>
                <i className="ri-align-right"></i>
            </div>
        </div>
    )
}

export default Navbar
