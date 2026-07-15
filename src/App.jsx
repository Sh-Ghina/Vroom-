// import { useState } from 'react'
import NavBar from './components/NavBar'
import Hero from './Sections/Hero'
import VisionSection from './Sections/VisionSection'
import FeaturesSection from './Sections/FeaturesSection'
import AppScreensSection from './Sections/AppScreens'
import BecomeDriver from './Sections/BecomeDriver'
import Footer from './components/Footer'
import './App.css'

function App() {

  return (
  <>
    <NavBar />
    <Hero />
    <VisionSection />
    <FeaturesSection />
    <AppScreensSection />
    <BecomeDriver />
    <Footer />
   </>
  )
}

export default App
