import React from 'react'

const ErorMassages = ({ error }) => {
  return (
    <div className='box'>
         <h1 className='error'>⛔ {error}</h1>
    </div>
  )
}

export {ErorMassages}