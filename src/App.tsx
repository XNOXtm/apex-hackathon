import React from 'react'
import { Particles } from "../src/components/ui/particles"

const App = () => {
  const color = "#ffffff";
  return (
   <div className=''>
      <Particles
        className="absolute inset-0 z-0"
        quantity={100}
        ease={80}
        color={color}
        refresh
      />
    </div>
  )
}

export default App