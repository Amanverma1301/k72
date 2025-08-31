import React from 'react'
import Video from '../components/home/Video'
import Homeherotext from '../components/home/Homeherotext'
import Homebottomtext from '../components/home/Homebottomtext'

function Home() {
  return (
    <>
     <div className="h-screen w-screen fixed bg-red-900">
      <Video/>
      </div>
      <div className="h-screen w-screen pb-5 overflow-hidden flex flex-col justify-between relative flex flex-col">
       <Homeherotext/>
       <Homebottomtext/>

      </div>
    </>
  )
}

export default Home
