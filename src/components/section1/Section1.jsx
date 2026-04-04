import React from 'react'
import Navbar from './Navbar'
import Page1Content from './Page1Content'





const Section1 = (props) => {

  console.log(props.user);

  return (
    <div className="h-screen w-full flex flex-col text-2xl font-bold overflow-hidden 
  bg-[url('https://i.pinimg.com/736x/4c/c1/aa/4cc1aacf3bda2ce1bd80cd9747f4e631.jpg')] 
   bg-center ">
   
      

      <Navbar />
      <Page1Content user={props.user} />








    </div>

  )
}

export default Section1