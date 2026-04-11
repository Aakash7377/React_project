import React from 'react'
import { useParams } from 'react-router-dom'

const Coursedatail = () => {
    const params = useParams()

  return (
    <div><h1>
        {params.id} Detail</h1></div>
  )
}

export default Coursedatail