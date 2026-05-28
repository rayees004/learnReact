import {useState,useEffect} from 'react'

const LearnUseEffects = () => {
    const [count,setc] = useState(0)
    const increse = ()=>{
        setc(count+1)
    }
    const [randomnum,setRandom] = useState(0)
    const random1 = ()=>{
        setRandom(parseInt( Math.random()*1000))
    }
    // any change effect the component call the function
    // useEffect(()=>{
    //     console.log("use effect called")
    // })
    
    // each variable changes affected call the function using array [add the variable]
    useEffect(()=>{
        console.log("use effect called")

        // this cleanup function this function only executed in array apply variable change time only 
        return ()=>{
            console.log("cleanup function is called")
        }
    },[])//other wise you only ontime load the effect use emplty array []
  return (
    <>
    <h2>Count:{count}</h2>
    <button onClick={increse}>increse</button>
    <hr />
    <h2>random : {randomnum}</h2>
    <button onClick={random1}>Generate Random</button>
    </>
  )
}

export default LearnUseEffects