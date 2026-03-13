import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc"; // Google icon
import "./Login.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ email, password });
  };

  const handleGoogleSignIn = () => {
    console.log("Sign in with Google");
    // Add OAuth flow here
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Sign in to your account</h2>

        {/* Google Sign-In */}
        <button className="btn-google" onClick={handleGoogleSignIn}>
          <FcGoogle size={24} />
          <span>Sign in with Google</span>
        </button>

        <div className="divider">or</div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit}>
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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary">
            Sign In
          </button>
        </form>

  <p className="signup-text">
  Don't have an account?{" "}
  <a href="/signup" className="signup-link">
    Sign Up
  </a>
</p>
      </div>
    </div>
  );
}