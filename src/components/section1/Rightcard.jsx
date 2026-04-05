import React from 'react'

const Rightcard = (props) => {

  console.log(props.id);
  return (

    <>
    
    <div className="h-full w-80 p-6  flex justify-center items-center shrink-0">

      <div id='' className="relative w-90 h-150 rounded-3xl overflow-hidden hover:scale-90 transition-transform duration-200">
        
     
        <img
          src={props.img}
          className="w-full h-full object-cover"
        />

  
        <div className="absolute inset-0 bg-black/30"></div>

    
        <div className="absolute top-4 left-4 bg-white text-black rounded-full w-8 h-8 flex items-center justify-center font-semibold">
          {props.id}
        </div>

     
        <div className="absolute bottom-6 left-4 right-4 text-white ">
          <p className="text-sm leading-relaxed ">
            {props.tag}
          </p>
        </div>

      </div>



      










    </div>












    </>
  )
}







export default Rightcard