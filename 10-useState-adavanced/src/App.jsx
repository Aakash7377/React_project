import React, { useState } from 'react'

const App = () => {
//  const [name,setName] = useState({user:'Akash',age:20})
const [num, setnum] = useState(20)

//  const changeA=()=>{
//   const newNum={...name};
//   newNum.user='RAJA'
//   newNum.age=45
//   setName(newNum)

// const changeA=()=>{
//   setName(prev=>({...prev,age:39}))
// }

// Batch binding

const changeA = ()=>{
  setnum(prev => (prev+1))
  setnum(prev => (prev+1))
}



  return (
    <div>
      <h1>
        {num}
        {/* {name.user},{name.age} */}
      </h1>
      <button onClick={changeA}>click</button>
    </div>
  )
}

export default App