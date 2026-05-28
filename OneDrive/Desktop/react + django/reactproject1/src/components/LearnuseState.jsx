import { useState } from "react"
const LearnuseState = ()=>{
    const [num,setNum]=useState(5) //usestate return two values values, function
    const increment = ()=>{
        console.log(num)
        setNum(num+1)
    }
    const [stock,setStock] = useState({name:'apple',price:100})

    const updatePrice =()=>{
        setStock({...stock,price:250})//three dot is spread operator this change exact data only other wise all data updated
    }

    return(
        <>
        <p>{num}</p>
        <button onClick={increment}>click here</button>
        <hr />
        <h2>{stock.name} : {stock.price}</h2>
        <button onClick={updatePrice}>Update Price</button>
        </>

    )
}

export default LearnuseState