import { useState } from "react"

const LearnRerendering = () => {
    const [islogin,setLogin]=useState(false)
    const [status,setStatus]= useState(true)
  return (
    <>
    
    <h1>
        LearnRerendering
    </h1>
    {islogin ? (<h2>login success </h2>):(<h2>please login</h2>)}
    {status && (<h2>show Data</h2>)}
    
    </>
  )
}
export default LearnRerendering
