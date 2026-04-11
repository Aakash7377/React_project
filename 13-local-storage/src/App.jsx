import React from 'react'

const App = () => {

  const user = {
    username : 'akash',
    age : 22,
    city:'Jaunpur'
  }
  localStorage.setItem('user',JSON.stringify(user))
  return (
    <div>App</div>
  )
}

export default App