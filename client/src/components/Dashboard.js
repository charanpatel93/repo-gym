import React, { useState } from 'react'
import Tonavigate from './Tonavigate'
import { useSelector } from 'react-redux'

function Dashboard() {
    let [met, setMet] = useState("");
  let [weight, setWeight] = useState("");
  let [time, setTime] = useState("");
  let [calories, setCalories] = useState(null);
  function caloriesBurned(met, weight, timeInMinutes) {
    let hours = timeInMinutes / 60;
    return met * weight * hours;
  }

  const handleCalculate = () => {
    const result = caloriesBurned(Number(met), Number(weight), Number(time));
    setCalories(result.toFixed(2));
  };

  let details=useSelector((store)=>{
      return store.details;
  })
  //  let joiningDate = localStorage.getItem("joiningDate");

  // let today = new Date();
  // let joinDate = new Date(joiningDate);

  // let diffTime = today - joinDate;
  // let diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // let isFeeDue = diffDays >= 30;
  return (
    <div>
      <Tonavigate></Tonavigate>
      <h2 className='comeback'>welcome back {details.firstname}</h2>
      {/* <div>
          <div className="dashboard-card">
      <h3>Membership Details</h3>

      <p>
        <strong>Joining Date:</strong>{" "}
        {joinDate.toDateString()}
      </p>

      <p>
        <strong>Days Completed:</strong> {diffDays} days
      </p>

      {isFeeDue ? (
        <div className="fee-due">
         <strong>Fee Due!</strong> Please renew your membership.
        </div>
      ) : (
        <div className="active">
         <h1 className='comebackkk'>✅ Membership Active</h1> 
        </div>
      )}
    </div>
      </div> */}
      <div className='calories'>
           <div >
      <h3 className='sahoo'>🔥 Calories Burn Calculator</h3>

      <input
        type="number"
        placeholder="MET value"
        value={met}
        onChange={(e) => setMet(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Time (minutes)"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <br /><br />

      <button onClick={handleCalculate}>
        Calculate
      </button>

      {calories && (
        <h3>🔥 Calories Burned: {calories} kcal</h3>
      )}
    </div>
    <div className="workout-card">
      <h3>🏋️ Weekly Workout Schedule</h3>
      <ul className="workout-list">
        <li><span>Monday</span><span>Chest</span></li>
        <li><span>Tuesday</span><span>Back</span></li>
        <li><span>Wednesday</span><span>Shoulders</span></li>
        <li><span>Thursday</span><span>Biceps</span></li>
        <li><span>Friday</span><span>Triceps</span></li>
        <li><span>Saturday</span><span>Legs</span></li>
        <li className="rest"><span>Sunday</span><span>Rest Day 😴</span></li>
      </ul>
    </div>
     
     </div>
    </div>
  )
}

export default Dashboard
