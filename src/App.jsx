import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Category from './components/Category'
import State from './components/State'
import Jybanner from './components/Jybanner'
import Joinbutton from './components/Joinbutton'
import Exams from './components/Exams'
import Card from './components/Card'
import Hotjobs from './components/Hotjobs'
import Hotjobcard from './components/Hotjobcard'
import ChooseCategory from './components/ChooseCategory'
import Jobtalkblog from './components/Jobtalkblog'
import Faqsection from './components/Faqsection'
import Sitefooter from './components/Sitefooter'

function App() {
  

  return (
    <>
      <Navbar/>
      <Hero/>
      <Category/>
      <State/>
      <Jybanner/>
      <Joinbutton/>
      <Exams/>
      <Card/>
      <Hotjobs/>
      <Hotjobcard/>
      <ChooseCategory/>
      <Jobtalkblog/>
      <Faqsection/>
      <Sitefooter/>
    </>
  )
}

export default App
