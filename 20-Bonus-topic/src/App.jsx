import React from 'react'
import { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {
  const [Theme, setTheme] = useState('Dark')
  return (
    <div>
      <Navbar theme={Theme} setTheme={setTheme}/>
      <h1>This is{Theme} </h1></div>
  )
}

export default App