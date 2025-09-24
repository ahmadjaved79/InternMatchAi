import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <input placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" />
      <input placeholder="Password" type="password" />
      <button onClick={() => navigate("/")}>Register</button>
    </div>
  );
}

export default Register;
