import React from 'react'

const Navbar = (props) => {

    function changeTheme(){
        props.setTheme('yellow')
        
    }
  return (
    <div>
        <p>{props.setTheme}</p>
        <button onClick={changeTheme}> Change theme </button>
        </div>
  )
}

export default Navbar