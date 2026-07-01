import React from 'react'

const ProjectCards = (props) => {
  return (
       <>
        <div className='group w-1/2 hover:rounded-4xl overflow-hidden relative'>
        <img className='group-hover:scale-110 h-full w-full object-cover hover:scale-110 transition-all' src={props.image1} alt="" />
        <div className='opacity-0 group-hover:opacity-100 absolute left-0 top-0 h-full w-full bg-black/30 flex justify-center items-center'>
          <h2 className='text-[3vw] font-[font1] uppercase border-2 pt-1 px-2 border-white text-white rounded-4xl'>Voir le projet</h2>
        </div>
        </div>
        <div className='group w-1/2 hover:rounded-4xl overflow-hidden relative'>
        <img className='group-hover:scale-110 h-full w-full object-cover hover:scale-110 transition-all'  src={props.image2} alt="" />
        <div className='opacity-0 group-hover:opacity-100 absolute left-0 top-0 h-full w-full bg-black/30 flex justify-center items-center'>
          <h2 className='text-[3vw] font-[font1] uppercase border-2 pt-1 px-2 border-white text-white rounded-4xl'>Voir le projet</h2>
        </div>
        </div>
       </>
  )
}

export default ProjectCards
