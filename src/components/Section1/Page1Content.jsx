import React from 'react'
import Page1Card from './Page1Card'

const Page1Content = () => {
  return (
    <div className='h-screen w-full px-6 py-3 rounded-4xl overflow-hidden relative'>
      <img className='h-full w-full rounded-4xl object-cover' src="https://plus.unsplash.com/premium_photo-1673697239981-389164b7b87f?q=80&w=1144&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
      <Page1Card />
    </div>
  )
}

export default Page1Content
