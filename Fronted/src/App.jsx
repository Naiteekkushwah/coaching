import React from 'react'
import Home from './Sactions/Home'
import Aboutes from './Sactions/Aboutes'
import Courses from './Sactions/Courses'
import Testmonials from './Sactions/Testmonials'
import Footer from './Sactions/Footer'
import Contact from './Sactions/Contact'

const App = () => {
  return (
    <div>
      <div id='Home'><Home/></div>
      <div id='Courses'><Courses/></div>
      <div id='About'><Aboutes/></div>
      <div id='Testimonials'><Testmonials/></div>
      <div id='Content'><Contact/></div>
      <div id='Footer'><Footer/></div>
    </div>
  )
}

export default App