import React, { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    let emailref = useRef();
 let passwordref = useRef();
 let navigate=useNavigate();
 let dispatch=useDispatch();

 useEffect(()=>{
    if(localStorage.getItem("token")){
        // validation()
    }},[])
 let validation=async()=>{
    let dataaa=new FormData()
    dataaa.append("token",localStorage.getItem("token"))  
    let reqoption={
        method:"POST",
        body:dataaa
    }

   let JSONData= await fetch("http://localhost:9696/validate",reqoption)
   let JSOData=await JSONData.json()
   console.log(JSOData);
  alert(JSOData.msg);

  if(JSOData.status === "success"){
dispatch({type:"login",data:JSOData.data});
  navigate("/Dashboard")
  }
 }
 let sendlogindata=async()=>{
    let dataaa=new FormData()
    dataaa.append("email",emailref.current.value) 
    dataaa.append("password",passwordref.current.value) 
    let reqoption={
        method:"POST",
        body:dataaa
    }

   let JSONData= await fetch("http://localhost:9696/login",reqoption)
   let JSOData=await JSONData.json()
   console.log(JSOData);
  alert(JSOData.msg);

  if(JSOData.status === "success"){
    if (!localStorage.getItem("joiningDate")) {
      localStorage.setItem("joiningDate", new Date().toISOString());
    }
    localStorage.setItem("token",JSOData.data.token);
dispatch({type:"login",data:JSOData.data});
  navigate("/Dashboard")
  }
 }

  return (
    <div>
       <div className="charan-rail">
  <img
    className="charangym"
    src="https://res.cloudinary.com/ggus-dev/image/private/s--4xEu_BxI--/c_auto,g_auto,w_563,h_564/v1/2405e908/logo.png.webp?_a=BAAAV6Bs"
    alt="Charan Gym Logo"
  />
  <h1 className="charan">GOLD'S GYM</h1>
</div>

   <div className="login-formm">
  <h2 className="login-title">💪 Login 💪</h2>
  <form>
    <div className="input-group">
      <label>Email</label>
      <input
        type="email"
        placeholder="Enter your email"
        ref={emailref}
      />
    </div>

    <div className="input-group">
      <label>Password</label>
      <input
        type="password"
        placeholder="Enter your password"
        ref={passwordref}
      />
    </div>

    <button
      className="login-btn"
      type="button"
      onClick={sendlogindata}
    >
      Login
    </button>
  </form>

  <br />
  <Link to="/signup" className="login-link">
    Signup
  </Link>
</div>
</div>
  )
}

export default Login
