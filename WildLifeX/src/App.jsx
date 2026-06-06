import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/home'
import Animal from './pages/animal'
import EcoSystem from './pages/ecoSystem'
import About from './pages/about'
import Contact from './pages/contact'
import Footer from './components/footer'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/animal"    element={<Animal />} />
        <Route path="/ecosystem" element={<EcoSystem />} />
        <Route path="/about"     element={<About />} />
        <Route path="/contact"   element={<Contact />} />
      </Routes>
      <Footer />
      
    </>
  )
}

export default App