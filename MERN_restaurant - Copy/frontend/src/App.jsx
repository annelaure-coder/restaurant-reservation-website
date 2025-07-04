import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import MenuDisplay from './Components/MenuDisplay'
import ReservationForm from './Components/ReservationForm'
import Footer from './Components/Footer'
import {ToastContainer} from 'react-toastify'

export const backendUrl = "http://localhost:4000/"




const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <Hero/>
      <MenuDisplay/>
      <ReservationForm/>
      <Footer />
    </div>
  )
}

export default App