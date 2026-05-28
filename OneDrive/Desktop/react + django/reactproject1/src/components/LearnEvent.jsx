
const handleevent = ()=>{
    console.log("button clicked")
}
const btnevent = (param)=>{
    console.log(param)
}
const LearnEvent = () => {
  return (
    <>
    <button onClick={handleevent}>click here</button>
    <button onClick={()=> btnevent("button 2 clicked change")}>click 2</button>
    </>
  )
}

export default LearnEvent