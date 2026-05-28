import { useRef, useState } from "react";

const LearnUseRef = () => {
    const [name,setName]= useState("")
    const NameReference = useRef()
    const perviousName = useRef()
    
    const ClearName = ()=>{
        setName("")
        NameReference.current.focus()
    }
    const inputOnchange = (e)=>{
        
       setName(e.target.value)
       perviousName.current = name
    }



  return (
    <>
      <h1>LearnUseRef</h1>
      <input ref={NameReference} type="text" value={name} onChange={inputOnchange} />
      <button onClick={ClearName}>clear</button>
      <p>previous Name:{perviousName.current}</p>
            
    </>
  );
};

export default LearnUseRef
