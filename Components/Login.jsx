import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("HOTEL"); // HOTEL | ADMIN
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!userName) return toast.warning("युजरनेम टाका");
    if (!password) return toast.warning("पासवर्ड टाका");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/user/log",
        { userName, password, role }
      );

      if (response.status === 200) {
        toast.success("लॉगिन यशस्वी!", { autoClose: 1200 });

        setTimeout(() => {
          role === "ADMIN" ? navigate("/admin") : navigate("/home");
        }, 1200);
      }
    } catch (error) {
      toast.error("चुकीचा युजरनेम किंवा पासवर्ड");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        
        {/* HOTEL BRAND */}
        <h1 className="hotel-name">जगदंबा हॉटेल</h1>
        <p className="hotel-location">पुणे</p>
        <p className="hotel-tagline">स्वाद आणि परंपरेचा संगम</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <i className="fa-solid fa-user"></i>
            <input
              type="text"
              placeholder="युजरनेम"
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <i className="fa-solid fa-lock"></i>
            <input
              type="password"
              placeholder="पासवर्ड"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn">
            लॉगिन करा
          </button>
        </form>

        <p className="register-text">
          नवीन वापरकर्ता?{" "}
          <span onClick={() => navigate("/register")}>
            खाते तयार करा
          </span>
        </p>

        <ToastContainer position="top-center" theme="colored" />
      </div>
    </div>
  );
}

export default Login;
































