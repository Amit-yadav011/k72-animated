import React, { createContext, useState } from 'react'
export  const Navbarcontext=createContext();
const Navcontext = ({children}) => {
  const[navopen,setnavopen]= useState(false);
  return (
    <div>
      <Navbarcontext.Provider value={[navopen,setnavopen]}>
         {children}
      </Navbarcontext.Provider>
    </div>
  )
}

export default Navcontext
