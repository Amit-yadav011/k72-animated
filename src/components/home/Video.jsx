import React from 'react'

const Video = () => {
  return (
    <div className='h-full w-full object-cover'>
      <video className='h-full w-full object-cover'  autoPlay loop muted  src="/homepage.mp4"></video>
    </div>
  )
}

export default Video
