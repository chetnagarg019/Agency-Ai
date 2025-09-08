import React, { useState } from 'react'
import Nav from './Components/Nav'
import Hero from './Components/Hero';
import Trusted from './Components/Trusted';
import ServiceData from './Components/ServiceData';
import LatestWork from './Components/LatestWork';
import Team from './Components/Team';
import Reach from './Components/Reach';
import { Toaster } from 'react-hot-toast';
import Footer from './Components/Footer';

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');

  return (
    <>
    <div className="relative min-h-screen dark:bg-black">
      <Toaster />
      <Nav theme={theme} setTheme={setTheme} />
      <Hero />
      <Trusted />
      <ServiceData/>
      <LatestWork />
      <Team />
      <Reach />
    <Footer theme={theme} />  
          </div>
    </>
  )
}

export default App
