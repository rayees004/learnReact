import {useState,useMemo} from 'react'

const LearnUseMemo = () => {
    const [num , setNum] = useState(0)
    const [an,setan] = useState(1000000000)
    function countNum(){
        if(num === 10){
            setan(999999999)
        }
        setNum(num +1 )

    }
    
    const sumofvalue = useMemo(()=>{
        
        let sum = 0
        for(let i=1;i<an;i++){
            sum += i
        }
        return sum
    },[an])

 
    console.log(`this the sum of number:${sumofvalue}`)
  return (
    <div>
        <p>count : {num}</p>
        <button onClick={countNum}>increse</button>
    </div>
  )
}

export default LearnUseMemo