import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

function Tonavigate() {
  let details=useSelector((store)=>{
   return store.details
  });
  let navigate=useNavigate();
  useEffect(()=>{
    if(details&&details.email){

    }else{
      navigate('/')
    }
  })
  return (
<nav className="salaar">
  <div className="nav-left">
    <img
      className="charangymm"
      src="https://1000logos.net/wp-content/uploads/2021/03/Golds-Gym-logo.png"
      alt="Charan Gym Logo"
    />
    <span className="brand">GOLD'S GYM</span>
  </div>

  <div className="nav-center">
    <Link to="/dashboard" className="nav-link">HOME</Link>
    <Link to="/exercise" className="nav-link">WORKOUTS</Link>
    <Link to="/dites" className="nav-link">FOOD DITES</Link>
    <Link to="/updateprofile" className="nav-link">UPDATE PROFILE</Link>
  </div>

  <div className="nav-right">
    <Link to="/" className="nav-link logout">Signout</Link>
  </div>
</nav>



  )
}

export default Tonavigate
