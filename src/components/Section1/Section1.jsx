import React from 'react'
import Navbar from './Navbar'
import Page1Content from './Page1Content'

const Section1 = () => {
  return (
    <div className='flex justify-center flex-col h-screen w-full'>
      <Navbar/>
      <Page1Content />
    </div>
  )
}

export default Section1
