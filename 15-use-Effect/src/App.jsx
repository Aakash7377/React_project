import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const App = () => {
const [Users, setUsers] = useState([])
// const [name, setName]=useState("");
const [count, setcount] = useState(30)

useEffect(()=>{

async function GithubProfile(){
  const response =  await fetch(`https://api.github.com/users?per_page=${count}`);
  const data = await response.json();
  setUsers(data)
  console.log('hello');
  
  
}
GithubProfile()

},[count])

// function handleChange(e){
// setName(e.target.value.toUpperCase())
// }

  return (
    <>

      <h1>Github User</h1>
      <input type="number" value={count} onChange={(e)=>setcount(e.target.value)}/>
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',flexWrap:'wrap',gap:'20px'}}>
      {
        Users.map(user=>(
          <img src={user.avatar_url} height={"100px"} width={"100px"} key={user.login}/>
        ))
      }
      </div>
   </>
  )
}

export default App