import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

export default function SignUpPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ name, email, password });
  };

  const handleGoogleSignUp = () => {
    console.log("Sign up with Google");
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        {/* Optional top accent bar */}
        <div className="card-top-bar"></div>

        <h2>Create your account</h2>

        {/* Google Sign Up */}
        <button className="btn-google" onClick={handleGoogleSignUp}>
          <FcGoogle size={24} />
          <span>Sign up with Google</span>
        </button>

        <div className="divider">or</div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary">
            Sign Up
          </button>
        </form>

        <p className="signin-text">
          Already have an account?{" "}
          <a href="/login" className="signin-link">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}