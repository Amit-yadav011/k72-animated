import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useLocation } from 'react-router-dom'
const Stairs = () => {
     const location= useLocation().pathname
     

  const stairsparentDiv=useRef(null)
  
  useGSAP(function(){
    const tl=gsap.timeline()
     tl.to(stairsparentDiv.current,{
      display:'block'
     })
     tl.from('.stair',{
      height:0,
      stagger:{
        amount:-0.25,
      }
     })
     tl.to('.stair',{
      y:'100%',
      stagger:{
        amount:-0.25,
      }
     })
     tl.to(stairsparentDiv.current,{
      display:'none',
     })
     tl.to('.stairs',{
       y:'0%',
     })
  },[location]) 

  return (
    <div>
      <div ref={stairsparentDiv} className='h-screen w-screen z-20 fixed '>
      <div className='h-full w-full flex top-0 fixed'>
        <div className='stair h-full w-1/5 bg-black '></div>
         <div className='stair h-full w-1/5 bg-black '></div>
         <div className='stair h-full w-1/5 bg-black '></div>
          <div className='stair h-full w-1/5 bg-black '></div>
           <div className='stair h-full w-1/5 bg-black '></div>
      </div>
      </div>
    </div>
  )
}

export default Stairs
