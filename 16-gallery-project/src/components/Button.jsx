import React from 'react'

const Button = ( {index, setIndex, setData}) => {
  return (
    <div className='flex justify-center items-center gap-6 p-4'>
      <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
      onClick={()=>{
        if(index>1){
          setIndex(index-1)
          setData([])
        }
      }}
      >Prev</button>
      <button>Page{index}</button>
      <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
      onClick={()=>{
        setData([])
        setIndex(index+1)
      }}
      >Next</button>
    </div>
  )
}

export default Button