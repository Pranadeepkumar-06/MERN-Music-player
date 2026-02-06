import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Homepage from "./pages/Homepage.jsx";
import Login from "./components/auth/Login.jsx";
//import Register from "./components/auth/Register.jsx";
import ResetPassword from "./components/auth/ResetPassword.jsx";

import "./App.css";
import Signup from "./components/auth/Signup.jsx";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { clearError, setError, setLoading, setUser } from "./redux/slices/authslice.js";
import { use } from "react";

function App() {

  const dispatch=useDispatch();
  const {token,user}=useSelector((state)=>state.auth);
  useEffect(()=>{
    const storedToken=token||localStorage.getItem("token");
    if(!storedToken || user) return;
    const fetchUser=async()=>{
      try {
        dispatch(setLoading(true));
        dispatch(clearError());
        const res=await axios.get(`${import.meta.env.VITE_BASE_URL}/api/auth/me`,{
          headers:{
            Authorization:`Bearer ${storedToken}` 
          }
        })
        dispatch(setUser({user:res.data,token:storedToken}));
      } catch (error) {
        console.error("get me failed",error.message);
        dispatch(logout());
        dispatch(setError(error?.response?.data.message||"Session expired , Please Login again"))
      }finally{
        dispatch(setLoading(false));
      }
    }
    fetchUser();
  },[dispatch,token,user]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Homepage />} />
        <Route path="/reset-password/:token" element={<ResetPassword/>}/>
      </Routes>
    </BrowserRouter>
  );
}



export default App;
