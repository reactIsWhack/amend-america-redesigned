import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router'
import Home from './pages/Home/Home.jsx'
import Navbar from './features/Navbar/Navbar.jsx'
import Footer from './features/Footer/Footer.jsx'


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
