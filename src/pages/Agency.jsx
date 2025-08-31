import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'
function Agency() {
 const imagedivref = useRef(null)
  const imageRef = useRef(null)

 const imagearray =[
  'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
 'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
 'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
 "https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg",
 "https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg",
 'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
 'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
 "https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg",
'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
'https://k72.ca/uploads/teamMembers/SophieA_640X960-640x960.jpg' ,
]


 gsap.registerPlugin(ScrollTrigger)
useGSAP(function(){
   gsap.to(imagedivref.current,{
    scrollTrigger:{
      trigger:imagedivref.current,
     
      start:'top 0%',
      end:"top -120%",
      scrub:true,
      pin:true,
      pinType:'transform',
      pinSpacing:true,
      pinReparent:true,
      anticipatePin:1,
      invalidateOnRefresh:true,

      onUpdate:(elem)=>{
        let imageindex; 
        if (elem.progress < 1) {

         imageindex= Math.floor(elem.progress * imagearray.length)

        } else {
          imageindex =imagearray.length-1;
        }
          imageRef.current.src =imagearray[imageindex];
          }
        }
   })


})


  return (
<div className="">
  <div className="section1">  
    <div ref={imagedivref}  className=' overflow-hidden h-[20vw] w-[15vw] rounded-4xl  absolute left-[31vw] top-[11vw]'>
<img ref={imageRef} className="h-full w-full object-cover" src={imagearray[0]} alt="" />
    </div>
    <div className=' relative text-white py-1 font-[font1]'>
         <div className=' mt-[55vh]'>
          <h1 className=' bold text-[20vw] text-center uppercase leading-[17vw]'>Soixan7e <br />
Douze
</h1>
         </div>
  <div className='pl-[38%] font-[font1] mt-10'>
    <p className='text-5xl' > &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre créativité. 
      On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. 
      Elle a des valeurs, une personnalité,
       une histoire. Si on oublie ça, on peut faire de bons chiffres à court 
       terme, mais on la tue à long terme. C’est pour ça qu’on 
       s’engage à donner de la perspective, pour bâtir 
       des marques influentes.</p>
  </div>
    </div>
</div> 
<div className="section2 h-screen ">

</div>
</div>
 
 )
}

export default Agency
