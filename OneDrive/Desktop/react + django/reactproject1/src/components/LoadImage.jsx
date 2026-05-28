import React from 'react'
import carImage from '../assets/images/carimage.jpg'

const LoadImage = () => {
  return (
    <>
    <div>LoadImage</div>
    <img src={carImage} alt="car image" width={400} />
    </>
  )
}

export default LoadImage