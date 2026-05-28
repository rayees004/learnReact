

const LearnLiftingState = (props) => {

    const handlebtn = ()=>{
        let stock = 'laptop'
        props.getstock(stock)

    }

  return (
    <>
    <div>LearnLiftingState</div>
    <button onClick={handlebtn}>click here</button>
    </>
    
  )
}

export default LearnLiftingState