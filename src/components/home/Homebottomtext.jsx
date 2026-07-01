import React from 'react'
import { Link } from 'react-router-dom'
const Homebottomtext = () => {
  return (
   <div className='font-[font2] flex items-center justify-center gap-2 text-white lg:pt-52 mt-96 lg:mt-0 '>
    <p className='absolute text-[2vh] lg:leading-relaxed leading-tight text-[font1] lg:w-[18vw] w-48 text-start right-2 bottom-33 text-gray-300'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
    <div className=' lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-28 flex items-center px-3 pt-1 lg:px-14 border-white rounded-full uppercase'>
      <Link className='text-[5vw] lg:mt-2'to='/agence'>Agence</Link>
    </div>
    <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-28 flex items-center px-3 pt-1 lg:px-14 border-white rounded-full uppercase'>
      <Link className='text-[5vw] lg:mt-2' to='/projects'>Projects</Link>
    </div>
    </div>
  )
}

export default Homebottomtext
