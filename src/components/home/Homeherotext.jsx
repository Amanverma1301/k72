 import React from 'react'
import Video from './Video'
 function Homeherotext() {
   return (
     <>
     <div className="font-[font1]   pt-5 text-center">
         <div className='text-[9vw]  justify-center flex items-center leading-[8vw]  uppercase text-white '>  L'étincelle    </div>
       <div  className='text-[9vw] justify-center flex items-center  uppercase leading-[8vw]  text-white '>
        qui
         <div className='h-[7vw] w-[15vw] -mt-5 overflow-hidden rounded-full'>
            <Video/>
        </div>
         génère
         </div>
       <div  className='text-[9vw] justify-center flex items-center  uppercase leading-[8vw]  text-white '>la créativité</div>
 
     </div>
     
     </>
   )
 }
 
 export default Homeherotext
 