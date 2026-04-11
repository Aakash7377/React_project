import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Clock = () => {

    const [time, settime] = useState(new Date().toLocaleTimeString())
    const [show,SetShow]=useState(true)



    useEffect(()=>{
        if(!show)
            return;
    const Intervalid=setInterval(()=>{ settime(new Date().toLocaleTimeString());
        console.log('hi');
        },1000)

    return ()=>{
        clearInterval(Intervalid)
    }

    },[show])

    



  return (
    <div>
        <button onClick={()=>SetShow(!show)}>{show?"hide":"show"}</button>
        {
            show&&<h1>Current Time:{time}</h1>
        }
    </div>
  )
}

export default Clock