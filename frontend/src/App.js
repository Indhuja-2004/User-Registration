import { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
  FaUser,
  FaEnvelope,
  FaPhone
} from "react-icons/fa";
import Users from "./Users";
import "./App.css";

function Registration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {

  if (!name || !email || !phone || !password || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }

  // Email validation
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

  // Phone validation
  if (!/^\d{10}$/.test(phone)) {
    alert("Phone number must contain exactly 10 digits");
    return;
  }

  // Password length validation
  if (password.length < 8) {
    alert("Password must be at least 8 characters");
    return;
  }

  // Confirm password validation
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    // Your fetch code starts here
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
         name,
         email,
        phone,
        password,
         registeredOn: new Date().toLocaleString(),
       }),
      });

      const data = await response.json();

      alert(data.message);

      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      alert("Server connection failed");
    }
  };

  return (
    <div className="container">

  <div className="header">
    <h1>GBRIT Solutions</h1>
    <h2>User Registration Form</h2>
  </div>

  <label>Name</label>
  <div className="input-box">
    <FaUser className="input-icon" />
    <input
      type="text"
      placeholder="Enter your name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  </div>

     <label>Email</label>
<div className="input-box">
  <FaEnvelope className="input-icon" />
  <input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

<label>Phone</label>
<div className="input-box">
  <FaPhone className="input-icon" />
  <input
    type="text"
    placeholder="Enter your phone number"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
  />
</div>
      <label>Password</label>
      <div className="password-box">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <span onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      <label>Confirm Password</label>
      <div className="password-box">
        <input
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
          {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

     <div className="button-group">
  <button onClick={handleRegister}>
    Register
  </button>

  <button
    className="reset-btn"
    onClick={() => {
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
    }}
  >
    Reset
  </button>
</div>
<br /><br />

<Link to="/users">
  View Registered Users
</Link>

      <div className="footer">
        © 2026 GBRIT Solutions | All Rights Reserved
      </div>

    </div>
  );
}
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Registration />}
      />

      <Route
        path="/users"
        element={<Users />}
      />
    </Routes>
  );
}

export default App;

