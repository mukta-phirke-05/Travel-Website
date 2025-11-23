import React from 'react'
import Facilities from './Facilities'


const Page2Top = (props) => {
  return (
    <div className='min h-[40vh] flex flex-col justify-between'>
      <div className='space-y-4'>
        <h1 className='text-black font-semibold flex items-center justify-center text-5xl'>Top values for you </h1>
        <h3 className='flex items-center text-base justify-center text-gray-600'>Try variety of benefits when using our services</h3>
      </div>
      <div className='gap-20 flex items-center justify-center'>
        {props.facilities.map(function (elem, idx) {
          return <Facilities key={idx} id={idx} icon={elem.icon} facility={elem.facility} description={elem.description} />
        })}
      </div>
    </div>
  )
}

export default Page2Top
