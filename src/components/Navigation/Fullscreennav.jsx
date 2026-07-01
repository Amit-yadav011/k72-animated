import { useGSAP } from '@gsap/react';
import React, { useContext, useRef } from 'react'
import { gsap } from 'gsap';
import { Navbarcontext } from '../../context/Navcontext';
import '../../index.css'

const Fullscreennav = () => {
  const fullnavlink=React.useRef(null);
  const [navopen,setnavopen]=useContext(Navbarcontext);
    const fullscreenRef=useRef(null);
 
    function gsapAnimation(){
    gsap.set('#fullscreennav',{display:'block'});
    const tl=gsap.timeline();
    tl.fromTo(fullnavlink.current,
       {opacity: 0, y: 100}, 
       {opacity: 1, y: 0, duration: 0.6, ease: 'power2.inOut'}
    )
    tl.fromTo('.link', {rotateX: 90, opacity: 0}, 
    {rotateX: 0, opacity: 1, stagger: {amount: 0.3}}
    )
  }

  function gsapreverse(){
    const tl=gsap.timeline({
       onComplete: ()=>{gsap.set('#fullscreennav',{display:'none'})}
    });
     tl.to('.link',{
        rotateX:90,
        opacity:0,
        stagger:{
            amount:0.1
        }
    })
    tl.to(fullnavlink.current,{
        opacity:0,
        y:0,
        transition:'ease.inOut',
        duration:.2,
    })
  }

  useGSAP(function(){
   if(navopen){
    gsapAnimation();
   }else{
    gsapreverse();
   }
  },[navopen])
  
  return (
    <div ref={fullscreenRef} id='fullscreennav' className='hidden z-50 h-screen w-full bg-black absolute overflow-hidden text-white'>
        <div ref={fullnavlink} className='relative'>
             <div className='flex justify-between items-start w-full p-5'>
             <div className='lg:w-36 w-18'>
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                      <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
      </svg>
        </div>
        <div onClick={()=>{
            setnavopen(false);
        }} className='lg:h-18 lg:w-18 h-8 w-8 relative cursor-pointer'>
            <div className='lg:h-24 h-10 w-1 absolute -rotate-45 origin-top bg-[#D3FD50]'></div>            
            <div className='lg:h-24 h-10 right-0 w-1 absolute rotate-45 origin-top bg-[#D3FD50]'></div>
        </div>
        </div>
      <div className='py-18'>
        <div className='link origin-top relative border-t-1 border-white '>
            <h1 className='font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'to='/projects' >Projets</h1>
            <div className='movelink top-0 absolute flex bg-[#D3FD50] text-black'>
                <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour Tout voir</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour Tout voir</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
              </div>
              <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour Tout voir</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour Tout voir</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
              </div>
            </div>
        </div>
         <div className='link origin-top relative border-t-1 border-white '>
            <h1 className='font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4' to='/agence'>Agence</h1>
            <div className='movelink top-0 absolute flex bg-[#D3FD50] text-black'>
                <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour tout savoir</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour tout savoir</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            </div>
             <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour tout savoir</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour tout savoir </h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            </div>
            </div>
        </div>
         <div className='link origin-top relative border-t-1 border-white '>
            <h1 className='font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Contact</h1>
            <div className='movelink top-0 absolute flex bg-[#D3FD50] text-black'>
                <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour envoyer un fax</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour envoyer un fax</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            </div>
             <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour envoyer un fax</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Pour envoyer un fax</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            </div>
            </div>
        </div>
         <div className='link origin-top relative border-t-1 border-b-1 border-white'>
            <h1 className='font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Blogue</h1>
            <div className='movelink top-0 absolute flex bg-[#D3FD50] text-black'>
                <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Lire les articles</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Lire les articles</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            </div>
             <div className='moveX flex items-center '>
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Lire les articles</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full ' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] leading-[0.9] text-center text-[7vw] uppercase pt-4'>Lire les articles</h2>
                <img className='h-[6vw] shrink-0 w-[16vw] object-cover rounded-full' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
            </div>
            </div>
        </div>
      </div>
        </div>
    </div>
  )
}

export default Fullscreennav
