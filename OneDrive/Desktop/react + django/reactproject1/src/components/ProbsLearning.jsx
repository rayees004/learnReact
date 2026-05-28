import React from 'react'

// const ProbsLearning = (props) => {
//   return (
//     <>
//     <div>ProbsLearning</div>
//     <h1>Name : {props.name}</h1>
//     <p>stock : {props.stock}</p>
//     </>
    

//   )
// }


const ProbsLearning = ({stock,name,price}) => {
  return (
    <>
    <div>ProbsLearning</div>
    <h1>Name : {name}</h1>
    <p>stock : {stock}</p>
    <p>price:{price}</p>
    </>
    

  )
}
export default ProbsLearning