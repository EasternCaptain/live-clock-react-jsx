import { useState } from 'react';

export default function Timer() {
  
  const [ now, setNow ] = useState(new Date())

  setInterval(() => {
    setNow(new Date()) 
  }, 1000)

  return (
    <div className="container">
      <h1 className="heading">LIVE CLOCK</h1> 
      <h2 className="clock">{now.toLocaleTimeString()}</h2>
    </div>
  )
}