import { useState } from "react";
import apiRequest from "../services/api";
import "../styles/Auth.css";

function Login({ onSwitch, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("token", data.token);

      // Navigate to dashboard after successful login
      onLogin();

    } catch (error) {
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  };

  
return (
  <div className="auth-container">

    {/* LEFT SIDE: BRANDING */}
   
<div className="auth-brand">
  <h1>ApplyTrack.</h1>

  <div className="brand-content">
    <h2>
      Your ambition.
      <br />
      <span>Your opportunities.</span>
      <br />
      One place.
    </h2>

    <p>
      Bring your job search together. Track applications,
      manage interviews and keep every opportunity
      within reach.
    </p>
  </div>

  <div className="brand-footer">
    <p>Stay organized. Keep moving forward.</p>
  </div>
</div>


    {/* RIGHT SIDE: LOGIN FORM */}
    <div className="auth-form-wrapper">

      <div className="login-card">

        <h1>Welcome back!</h1>
        <p>Sign in to continue to ApplyTrack.</p>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            className="auth-submit-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">
          Don't have an account?{" "}
          <button type="button" onClick={onSwitch}>
            Register
          </button>
        </p>

      </div>
    </div>
  </div>
);

}

export default Login;