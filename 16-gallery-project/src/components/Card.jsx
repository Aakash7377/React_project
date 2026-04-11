import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url} target='_blank'>
        <div className='h-40 w-44 overflow-hidden bg-white'>
        <img className='h-full object-cover gap-1.5' src={props.elem.download_url} alt="" />
      </div>
      <h2 className='font-bold'>{props.elem.author}</h2>
      </a> 
    </div>
  )
}

export default Card