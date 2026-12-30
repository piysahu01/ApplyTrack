import { useState } from "react";
import apiRequest from "../services/api";
import "../styles/Auth.css";

function Register({ onSwitch }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      setMessage(data.message);

      setName("");
      setEmail("");
      setPassword("");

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

    {/* RIGHT SIDE: REGISTRATION FORM */}
    <div className="auth-form-wrapper">
      <div className="login-card">

        <h1>Create account</h1>
        <p>Start organizing your career journey today.</p>

        <form onSubmit={handleRegister}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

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
              placeholder="Create a password"
              minLength={6}
              required
            />
          </div>

          <button
            className="auth-submit-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={onSwitch}>
            Login
          </button>
        </p>

      </div>
    </div>

  </div>
);

}

export default Register;