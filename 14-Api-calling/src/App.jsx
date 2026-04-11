import React,{ useState } from 'react'
import axios from 'axios'

const App = () => {

  // async function getData(){
  //   const data =  await fetch('https://jsonplaceholder.typicode.com/todos')
  //   console.log(data);
  // }


  // const getData = async ()=>{
  //   const response =  await fetch('https://jsonplaceholder.typicode.com/todos')
  //   const data =  await response.json();
  //   console.log(data);
    
    
  // }

// const getData = async ()=>{
//     const response =  await 
//     axios.get('https://jsonplaceholder.typicode.com/todos')
//     console.log(response.data[1].title);
    
// }

const [data, setdata] = useState([])

const getData = async ()=>{
  const response = await axios.get('https://picsum.photos/v2/list')
  setdata(response.data)
  
  
}

  return (
    <div>
      <button onClick={getData}>click</button>
    <div>
      {data.map(function(elem,idx){
        return <h3>hello ,{elem.author} {idx}</h3>
      })}
    </div>
    </div>
  )
}

export default App