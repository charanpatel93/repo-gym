import React from 'react'
import Tonavigate from './Tonavigate'
import { useSelector } from 'react-redux';

function Dites() {
  let details=useSelector((store)=>{
      return store.details;
  })
  return (
    <div>
      <Tonavigate></Tonavigate>
      <h1>food</h1>
      <div className="diet-grid">

  <div className="diet-card">
    <div className="diet-icon">🥗</div>
    <h3>Weight Loss Diet</h3>
    <ul className="diet-points">
      <li>Low-calorie, high-fiber South Indian meals</li>
      <li>Includes idli, sambar, vegetables, fruits</li>
      <li>Reduces oil, sugar, and late-night eating</li>
      <li>Supports healthy and gradual fat loss</li>
    </ul>
  </div>

  <div className="diet-card">
    <div className="diet-icon">💪</div>
    <h3>Muscle Gain Diet</h3>
    <ul className="diet-points">
      <li>High-protein vegetarian food plan</li>
      <li>Includes dal, paneer, milk, peanuts</li>
      <li>Improves muscle recovery and strength</li>
      <li>Best with regular strength training</li>
    </ul>
  </div>

  <div className="diet-card">
    <div className="diet-icon">🌱</div>
    <h3>Vegetarian Diet</h3>
    <ul className="diet-points">
      <li>Plant-based South Indian foods</li>
      <li>Includes grains, pulses, vegetables</li>
      <li>Provides balanced daily nutrition</li>
      <li>Suitable for all age groups</li>
    </ul>
  </div>

  <div className="diet-card">
    <div className="diet-icon">💰</div>
    <h3>Budget Friendly Diet</h3>
    <ul className="diet-points">
      <li>Uses affordable local ingredients</li>
      <li>Includes rice, dal, chana, peanuts</li>
      <li>No supplements or costly items</li>
      <li>Easy to follow every day</li>
    </ul>
  </div>

  <div className="diet-card">
    <div className="diet-icon">🍛</div>
    <h3>South Indian Diet</h3>
    <ul className="diet-points">
      <li>Traditional South Indian meals</li>
      <li>Includes idli, dosa, sambar, rasam</li>
      <li>Nutritious and easy to digest</li>
      <li>Ideal for long-term health</li>
    </ul>
  </div>

</div>

    </div>
  )
}

export default Dites
