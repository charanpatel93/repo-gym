import React from "react";
import Tonavigate from "./Tonavigate";
import { useSelector } from "react-redux";

function Exercises() {
  let details = useSelector((store) => {
    return store.details;
  });
  return (
    <div>
      <Tonavigate></Tonavigate>
      <h1>Exercises</h1>
      <div className="workout-grid">
        <div className="workout-box">
          <div className="workout-icon">
            <img
              className="sheduleres"
              src="https://www.mensjournal.com/.image/w_3840,q_auto:good,c_fill,ar_16:9/MTk2MTM2ODMyNjk1MDE4NjQx/main-cable-chest-arms.jpg"
            ></img>
          </div>
          <h3 className="workout-title">Monday – Chest</h3>
          <p className="workout-desc">
            This chest workout focuses on building upper and middle chest
            strength. Exercises improve pushing power and muscle definition.
            Maintain proper form for better muscle activation. Ideal for
            beginners and intermediate levels.
          </p>
        </div>

        <div className="workout-box">
          <div className="workout-icon">
            {" "}
            <div className="workout-icon">
              <img
                className="sheduleres"
                src="https://res.cloudinary.com/ggus-dev/image/private/s--XR-LMTcO--/c_auto,g_auto,w_3480,h_2400/v1/25fcf1e9/blog-best-back-exercises.webp?_a=BAAAV6DQ"
              ></img>
            </div>
          </div>
          <h3 className="workout-title">Tuesday – Back</h3>
          <p className="workout-desc">
            This back workout focuses on building upper and lower back strength.
            Exercises improve posture, pulling power, and back thickness.
            Maintaining proper form helps activate the lats and spine muscles.
            Ideal for beginners and intermediate levels.
          </p>
        </div>

        <div className="workout-box">
          <div className="workout-icon">
            {" "}
            <div className="workout-icon">
              <img
                className="sheduleres"
                src="https://www.myprotein.co.in/images?url=https://blogscdn.thehut.net/app/uploads/sites/478/2019/06/shoulder-workout-min_1646837508.jpg&format=webp&auto=avif&width=700&height=385&fit=crop"
              ></img>
            </div>
          </div>
          <h3 className="workout-title">Wednesday – Shoulders</h3>
          <p className="workout-desc">
            This shoulder workout focuses on building strong and rounded
            shoulders. Exercises improve shoulder stability and upper body
            strength. Maintaining proper posture prevents injury and improves
            results. Ideal for beginners and intermediate levels.
          </p>
        </div>

        <div className="workout-box">
          <div className="workout-icon">
            {" "}
            <div className="workout-icon">
              <img
                className="sheduleres"
                src="https://www.allmaxnutrition.com/cdn/shop/articles/IMG_3822-1-1536x1023-9691127_1492ef91-01f0-4874-8fe8-362d42f9209b.jpg?v=1760436931&width=1500"
              ></img>
            </div>
          </div>
          <h3 className="workout-title">Thursday - Biceps</h3>
          <p className="workout-desc">
            This biceps workout focuses on building arm strength and muscle
            size. Exercises improve pulling strength and arm definition.
            Controlled movements ensure better muscle contraction and growth.
            Ideal for beginners and intermediate levels.
          </p>
        </div>

        <div className="workout-box">
          <div className="workout-icon">
            {" "}
            <div className="workout-icon">
              <img
                className="sheduleres"
                src="https://i0.wp.com/www.muscleandfitness.com/wp-content/uploads/2019/12/arms-triceps-gym-cable-machine.jpg?w=1300&h=731&crop=1&quality=86&strip=all"
              ></img>
            </div>
          </div>
          <h3 className="workout-title">Friday - Triceps</h3>
          <p className="workout-desc">
            This triceps workout focuses on building the back of the arms.
            Exercises improve pushing power and overall arm strength. Proper
            technique helps isolate the triceps effectively. Ideal for beginners
            and intermediate levels.
          </p>
        </div>

        <div className="workout-box">
          <div className="workout-icon">
            {" "}
            <div className="workout-icon">
              <img
                className="sheduleres"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSSWD172MSXFNWKWzO-f1kBsWql0F_His3vw&s"
              ></img>
            </div>
          </div>
          <h3 className="workout-title">Saturday - Legs</h3>
          <p className="workout-desc">
            This leg workout focuses on building lower body strength and muscle
            endurance. Exercises improve balance, power, and overall leg
            stability. Proper form helps activate quads, hamstrings, glutes, and
            calves effectively. Ideal for beginners and intermediate levels.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Exercises;
