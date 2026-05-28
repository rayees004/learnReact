import {useState} from 'react'

const CounterApp = () => {

    const [count,setCount] = useState(0)
    const increse = ()=>{
        setCount(count+1)
    }
    const decrese = ()=>
    {
        setCount(count-1)
    }
    const reset = ()=>{
        setCount(0)
    }

    const setNumber = (num)=>{
        console.log('setNumber on working')
        setCount(num)
        
    }

  return (
    <>
    <h2>Number: {count}</h2>
    <button onClick={increse}>increse</button>&nbsp;
    <button onClick={decrese}>decrese</button>&nbsp;
    <button onClick={reset}>reset</button>
    <hr />
    {/* implementing single function */}
    <button onClick={()=>{setNumber(count+1)}}>increse</button>&nbsp;
    <button onClick={()=>{setNumber(count-1)}}>decrese</button>&nbsp;
    <button onClick={()=>{setNumber(1)}}>reset</button>
    </>
  )
}

export default CounterApp