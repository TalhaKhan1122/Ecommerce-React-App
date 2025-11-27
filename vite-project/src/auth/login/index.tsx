import { useState } from "react";
import "./index.css";
import { axiosInstance } from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const loginUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("user/login", {
        email,
        password,
      });

      if (response.status === 200 && response.data.status === "success") {
        login(response.data.data);
        toast.success("Login Successful");
        navigate("/shop");
      } else {
        toast.warning(response.data.message || "Login failed");
      }
    } catch (error) {
      toast.error(`${error}` || "An unexpected error occurred");
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <form onSubmit={loginUser}>
        <div className="heading">
          <p style={{ fontSize: "25px" }}>Login</p>
        </div>

        <div className="main-content">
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
            Login
          </button>
        </div>

        <div>
          <span>
            Don't have an account? <Link to="/register">Signup</Link>
          </span>
        </div>
      </form>
    </>
  );
};

export default Login;
