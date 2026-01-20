import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Registration.css";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Registration() {
  const navigate = useNavigate();

  const [userFullName, setUserFullName] = useState("");
  const [userAddress, setUserAddress] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [contact, setContact] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!userFullName) return toast.warning("पूर्ण नाव टाका");
    if (!userAddress) return toast.warning("पत्ता टाका");
    if (!userEmail) return toast.warning("ईमेल टाका");
    if (!/^\d{10}$/.test(contact))
      return toast.warning("मोबाईल नंबर 10 अंकी असावा");
    if (!userName) return toast.warning("युजरनेम टाका");
    if (!password) return toast.warning("पासवर्ड टाका");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/user/register",
        {
          userFullName,
          userAddress,
          userEmail,
          contact,
          userName,
          password,
        }
      );

      if (response.status === 200) {
        toast.success("नोंदणी यशस्वी!", { autoClose: 1200 });
        setTimeout(() => navigate("/"), 1200);
      }
    } catch (error) {
      toast.error("नोंदणी अयशस्वी");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h1 className="hotel-name">जगदंबा हॉटेल</h1>
        <p className="hotel-location">पुणे</p>
        <p className="hotel-tagline">नवीन खाते तयार करा</p>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <input
              type="text"
              placeholder="पूर्ण नाव"
              onChange={(e) => setUserFullName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="पत्ता"
              onChange={(e) => setUserAddress(e.target.value)}
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              placeholder="ईमेल"
              onChange={(e) => setUserEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="मोबाईल नंबर"
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="युजरनेम"
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="पासवर्ड"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="register-btn">
            नोंदणी करा
          </button>
        </form>

        <p className="login-text">
          आधीच खाते आहे?{" "}
          <span onClick={() => navigate("/")}>लॉगिन करा</span>
        </p>

        <ToastContainer position="top-center" theme="colored" />
      </div>
    </div>
  );
}

export default Registration;
















































