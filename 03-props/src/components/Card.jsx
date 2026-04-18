import React from 'react'


const Card = ({ name, age, img }) => {
  return (
    <div className="card">
      <img src={img} alt="profile" />
      <h1>{name}, {age}</h1>
      <p>Lorem ipsum dolor sit amet</p>
      <button>View Profile</button>
    </div>
  )
}

export default Card