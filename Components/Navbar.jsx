import React, { useState } from 'react';
import "./Navbar.css";
import {useNavigate} from "react-router-dom";

import { FaSignOutAlt } from "react-icons/fa";


import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function Navbar() {


  const [openDropdown, setOpenDropdown] = useState(false);
  const navigate = useNavigate(); // <-- move to one page to another page

  const handleDropdown = () => {
    setOpenDropdown(!openDropdown);
  };


  const handleLogout = () => {
   
  
    toast.success('Admin Logout Successfully!', {
      position: "top-center",
      autoClose: 2000, // 2 seconds
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });
  
    setTimeout(() => {
      navigate("/"); // Navigate after 1 seconds (after showing toast)
    }, 2000);

  };

  return (
    <>
    <div className="navbar">
        <div className="nav-buttons">
        <button onClick={() => navigate("/home/dashboard")} >DASHBOARD</button>
        </div>
        <div className="left-nav">
          
              <button onClick={() => navigate("/home/Reports")}>REPORTS</button>
         <button onClick={() => navigate("/home/Pos")}>POS</button>
         
         <button onClick={() => navigate("/home/Product")}>PRODUCT</button>
         <button onClick={() => navigate("/home/Category")}>CATEGORY</button>
   
        </div>


          <div className="right-nav-ad" onClick={handleDropdown}>
          <nav> <i className="bi bi-person-fill fs-4"></i> ADMINISTRATOR </nav>
          {openDropdown && (
            <div className="simple-dropdown">
              <ul>
                <li onClick={handleLogout}><b>Logout</b> <FaSignOutAlt color="black" size="20px" style={{ marginLeft: "5px" }} /> </li>
               </ul>
            </div>
          )}
        </div>


      </div>

      <ToastContainer />
    </>
 );
}

export default Navbar