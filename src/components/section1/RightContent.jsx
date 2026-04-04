import React from 'react'
import Rightcard from './Rightcard'

const RightContent = (props) => {

  console.log(props.user);
  return (
    <div id='rightcontent' className='h-full w-3/4  overflow-x-auto  flex-nowrap  overflow-hidden rounded-sm flex '>

{props.user.map((elem, index) => (
  <Rightcard key={index} img={elem.img} tag={elem.intro} id={elem.id}/>
))}






    </div>










  )
}

export default RightContent