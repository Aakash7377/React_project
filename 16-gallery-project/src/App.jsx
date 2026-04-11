import React from 'react'
import axios from 'axios'
import {useState} from 'react'
import { useEffect } from 'react'
import Card from './components/Card'
import Button from './components/Button'

const App = () => {

  const [data, setData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
  setData(response.data)
  }



  useEffect(function(){
    getData()
  },[index])
    
    



  let printUser = <h1 className='font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading....</h1>
  if(data.length>0){
    printUser=data.map(function(elem,idx){
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black h-screen overflow-auto text-white'>
      <h1 className='bg-red-500 fixed text-4xl'>{index}</h1>
    <div className='flex-wrap flex gap-2'>
      {printUser}
    </div>
    
    <div>
      <Button
      index={index}
      setIndex={setIndex}
      setData={setData}/>
    </div>
    </div>
  )
}

export default App