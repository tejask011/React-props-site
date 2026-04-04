import React from 'react'
import LeftText from './LeftText'
import RightContent from './RightContent'

const Page1Content = (props) => {

  console.log(props.user);
  return (
    <div className='py-2 flex items-stretch justify-between flex-1 min-h-0 px-14 gap-10 '>
      
      <LeftText />
      <RightContent user={props.user} />






    </div>
  )
}

export default Page1Content