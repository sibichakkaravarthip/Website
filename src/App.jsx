import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Route,Routes } from 'react-router-dom'
import './App.css'
import { Navbar } from './Components/Navbar'
import { Home } from './Main/pages/Home'
import { About } from './Main/pages/About'
import { Contact } from './Main/pages/Contact'
import { Login } from './Main/pages/Login'
import { Singin } from './Main/pages/Singin'
import {Main} from './Main/Main'
import {Footer} from './Components/Footer'
import RoomBookingApp from './RoomBookingApp';

function App() {
  return (
   <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}/>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/clic" element={<Login/>}/>
      <Route path="/click" element={<Login />} />

      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/rooms" element={<RoomBookingApp />} />
      <Route path="/singin" element={<Singin />} />
      </Routes>
      <Main /> 
{/* <RoomBookingApp /> */}
      <Footer />
    </>
  )
}

export default App
