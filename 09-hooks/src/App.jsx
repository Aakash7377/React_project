import React from 'react'
import { useState } from 'react'


const App = () => {
const [num, setnum] = useState(0)

const increment=()=>{
  setnum((prevcount)=>prevcount+1)
};

const decrement=()=>{
  setnum((prevcount)=>prevcount-1)
};

const reset=()=>{
  setnum(0);
};

  
    return (
    <div>
      <h1>Count: {num}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );

};


export default App