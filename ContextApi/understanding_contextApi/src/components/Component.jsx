import React, { useContext } from 'react'
import { counterContext } from '../context/context'
//import { counterContext1 } from '../context/context'
function Component() {
    const counter= useContext(counterContext)
    //console.log(counter[0], "counter logged ");
    
    //const {count,setCount} = useContext(counterContext1)
  return (
    <>
    <div className='text-white'>this is {counter} and this is// </div>
    <button onClick={()=>setCount(100)}>change this</button>
    </>
    
  )
}

export default Component