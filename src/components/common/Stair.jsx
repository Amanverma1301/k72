import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'
import { useLocation } from 'react-router-dom'



const Stair = (props) => {


const currentpath = useLocation().pathname
const pageRef = useRef(null)
const stairparentref = useRef(null);

useGSAP(function(){

  const t1 = gsap.timeline()
t1.to(stairparentref.current,{
    display:'block'
})
  t1.from('.stair',{
    height:0,
    stagger:{
      amount:-0.25
    }
  })
  t1.to('.stair',{
    y:'100%',
    stagger:{
      amount:-0.25
    }
  })
  t1.to(stairparentref.current,{
    display:'none'
  })
  t1.to('.stair',{
    y:'0',
   
  })

  gsap.from(pageRef.current,{
    opacity:0,
    delay:1.3,
    scale:1.2


  })
},[currentpath])
  return (
      <div>
         <div ref={stairparentref} className='h-screen w-full flex  fixed z-10 top-0'>
   <div className="h-full w-full flex">
    <div className="stair h-full w-1/5 bg-black" ></div>
    <div className="stair h-full w-1/5 bg-black" ></div>
    <div className="stair h-full w-1/5 bg-black" ></div>
    <div className="stair h-full w-1/5 bg-black" ></div>
    <div className="stair h-full w-1/5 bg-black" ></div>
</div>
   </div>
   <div ref={pageRef}>
    {props.children}
   </div>
      </div>
  )
}

export default Stair
