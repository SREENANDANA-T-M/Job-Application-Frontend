import React from 'react'
import NotFoundImage from '../assets/pagenotfound.png'
function Pnf() {
  return (
    <>
    <div style={{ textAlign: 'center', padding: '10px' }}>
      <img 
        src={NotFoundImage} 
        alt="Page Not Found" 
        style={{ maxWidth: '50%',}} 
      />
    </div>
    </>
  )
}

export default Pnf