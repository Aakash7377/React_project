import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div>
      <Card user='Akash' age={18} img='https://images.unsplash.com/photo-1761839258657-457dda39b5cc?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' />
      <Card user='Manoj' age={18} img='https://images.unsplash.com/photo-1773332585687-85beb4da71ab?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' />
      </div>
   
  )
}

export default App