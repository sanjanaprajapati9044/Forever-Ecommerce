import React from "react";
import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Add from "./pages/Add.jsx";
import List from "./pages/List.jsx";
import Order from "./pages/Order.jsx";
import Login from './components/Login.jsx'

export const backendUrl  = import.meta.env.VITE_BACKEND_URL
export const currency = '$'
const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token' ) || '' );

  useEffect(()=>{
    localStorage.setItem('token',token)
  },[token])
  
  return (
    <>
     <ToastContainer />
     
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <div>
          <Navbar setToken={setToken}/>
          <div className=" flex w-full ">
            <Sidebar />
            <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base ">
              <Routes>
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/order" element={<Order token={token} />} />
              </Routes>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
