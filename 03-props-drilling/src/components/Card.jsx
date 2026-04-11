import React from 'react'

const Card = (props) => {
  // console.log(props.user,props.age);
  
  return (
        <div className="card">
          <img src={props.img} alt="image-unflash" />
        <h1>{props.user}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, odit.</p>
        <button>View profile </button>
    </div>
  )
}

export default Card