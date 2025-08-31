 import React from 'react'
 import {Link,} from 'react-router-dom'

 function Homebottomtext() {
   return (
     <>
      
<div className='font-[font2] bold flex items-center justify-center gap-5  text-white'>
<div className="border-3 hover:border-[#d3fd50] hover:text-[#d3fd50] px-10 leading-[5vw] border-white rounded-full flex items-center  uppercase">
 <Link className='text-[7vw] mt-5' to='/Project'>Project</Link>

</div>
<div className="border-3  px-10 hover:border-[#d3fd50] hover:text-[#d3fd50] leading-[5vw] border-white rounded-full flex items-center  uppercase">
<Link className='text-[7vw] mt-5 ' to='/Agency'>Agence</Link>
</div>    
  </div>
     </>
   )
 }
 
 export default Homebottomtext
 