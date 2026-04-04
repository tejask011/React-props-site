import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/Section2'
import Navbar from './components/section1/Navbar'

const App = () => {

  const user=[


    { 
      id:0,
      img:'https://i.pinimg.com/1200x/9e/8f/72/9e8f72aef9df62b1cf1384bdf7ff8056.jpg',
      intro:'Creative projects thrive when imagination blends with discipline, producing unique outcomes that inspire innovation, foster teamwork, and encourage continuous learning.',
      
    },

     { 
      id:1,
      img:'https://i.pinimg.com/736x/22/42/93/22429310aae359b9991b2089154ca3dd.jpg',
      intro:'Technology evolves rapidly, demanding adaptability, creativity, and resilience; those who embrace change discover new paths, unlock growth, and achieve lasting success.',
      
    },
    

     { 
      id:2,
      img:'https://i.pinimg.com/1200x/bd/09/3b/bd093bfed7e0c3160e235b2af7edd249.jpg',
      intro:'Bright ideas often emerge when curiosity meets persistence, shaping solutions that inspire progress, encourage collaboration, and transform challenges into opportunities.',
      
    },


     { 
      id:3,
      img:'https://i.pinimg.com/1200x/9e/8f/72/9e8f72aef9df62b1cf1384bdf7ff8056.jpg',
      intro:'Creative projects thrive when imagination blends with discipline, producing unique outcomes that inspire innovation, foster teamwork, and encourage continuous learning.',
      
    },

     { 
      id:4,
      img:'https://i.pinimg.com/736x/22/42/93/22429310aae359b9991b2089154ca3dd.jpg',
      intro:'Technology evolves rapidly, demanding adaptability, creativity, and resilience; those who embrace change discover new paths, unlock growth, and achieve lasting success.',
      
    },
    

     { 
      id:5,
      img:'https://i.pinimg.com/1200x/bd/09/3b/bd093bfed7e0c3160e235b2af7edd249.jpg',
      intro:'Bright ideas often emerge when curiosity meets persistence, shaping solutions that inspire progress, encourage collaboration, and transform challenges into opportunities.',
      
    },
    
    

  ]



  return (
   <div>

    <Section1 user={user}/>
    <Section2 />



    
    
   

    
    


    
   </div>
  )
}

export default App