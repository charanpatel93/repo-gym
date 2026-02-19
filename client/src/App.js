import './App.css';
import Dashboard from './components/Dashboard';
import Dites from './components/Dites';
import Exercises from './components/Exercises';
import Login from './components/Login';
import Signup from './components/Signup';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import UpdateProfile from './components/UpdateProfile';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup></Signup>}></Route>
        <Route path="/" element={<Login></Login>}></Route>
        <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
        <Route path="/exercise" element={<Exercises></Exercises>}></Route>
        <Route path="/dites" element={<Dites></Dites>}></Route>
        <Route path="/updateprofile" element={<UpdateProfile></UpdateProfile>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
