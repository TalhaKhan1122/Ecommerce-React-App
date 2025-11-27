import { useState } from "react";
import "./index.css";
import { axiosInstance } from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import { Link } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");

  const signup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/user/register", {
        email,
        userName,
        password,
      });
      if (response.data.data) {
        navigate("/home");
        login(response.data.data);
      }
    } catch (error) {
      console.error("error", error);
    }
  };

  return (
    <form onSubmit={signup}>
      <div className="heading">
        <p style={{ fontSize: "25px" }}>Signup</p>
      </div>
      <div className="main-content">
        <div className="email" style={{ gap: "0.5rem" }}>
          <label htmlFor="userName">UserName:</label>
          <input
            className="input-email"
            id="userName"
            type="text"
            placeholder="Enter UserName..."
            required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>
        <div className="email" style={{ gap: "0.5rem" }}>
          <label htmlFor="email">Email Address:</label>
          <input
            className="input-email"
            id="email"
            type="email"
            placeholder="Enter Email..."
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="password" style={{ gap: "0.5rem" }}>
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            className="input-password"
            placeholder="Enter Password..."
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>
      <div className="button-div">
        <button type="submit" className="button">
          Create Account
        </button>
      </div>
      <div>
        <span>
          Already a user? <Link to="/login">Login</Link>
        </span>
      </div>
    </form>
  );
};

export default Register;
