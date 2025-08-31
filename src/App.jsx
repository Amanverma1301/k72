import React, { useRef } from 'react'
import {Link,Route,Routes} from 'react-router-dom'
import Home from './pages/Home'
import Agency from './pages/Agency'
import Project from './pages/Project'
import Navbar from './components/Navbar/Navbar'
import Fullscreennav from './components/Navbar/fullscreennav'


function App() {


  return (

    <>
    <Fullscreennav/>

 <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
            <Route path='/Agency' element={<Agency/>}/>
      <Route path='/Project' element={<Project/>}/>

     </Routes>
    </>
  )
}

export default App
