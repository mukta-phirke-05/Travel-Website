import React from 'react'
import Page2Top from './Page2Top'
import Page2Bottom from './Page2Bottom'

const Section2 = (props) => {
  return (
    <div className='mt-9 h-screen w-full '>
      <Page2Top facilities={props.facilities}/>
      <Page2Bottom tours={props.tours} />
    </div>
  )
}

export default Section2
