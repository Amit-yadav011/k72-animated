import React from 'react'
import Video from './Video'
const Homeherotext = () => {
  return (
    <div className='font1 text-white  mt-48 lg:mt-0'>
      <div className='lg:text-[9vw] text-[12vw] uppercase lg:leading-[9vw] leading-[12vw] '>
             L'étincelle
      </div>
      <div className='lg:text-[9vw] text-[12vw] uppercase lg:leading-[6vw] leading-[12vw] flex justify-center items-center'>
        qui <div className='h-[7vw] w-[15vw] rounded-full overflow-hidden'><Video/></div> génère
      </div>
      <div className='lg:text-[9vw] text-[12vw] uppercase lg:leading-[9vw] leading-[12vw]' >la créativité</div>
    </div>
  )
}

export default Homeherotext
