import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Footer from './components/Footer.jsx';
import HomeVisit from './pages/HomeVisit.jsx';

function App() {


  return (
    <>
    <BrowserRouter>
    <div className='flex flex-col min-h-screen'>
      <Navbar />
       <main className='grow'>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-appointment" element={<HomeVisit />} />
      </Routes>
      </main>
      <Footer />
    </div>
    </BrowserRouter>
    </>
  )
}

export default App
