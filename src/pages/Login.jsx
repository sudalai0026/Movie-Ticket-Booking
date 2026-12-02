
import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Spin } from "antd";
import back from "../assets/back.mp4";
import { auth } from "../firebase";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const [isSignup, setIsSignup] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Login and Create Account
  async function log(e) {
    e.preventDefault();

    setMessage("");
    setSuccess("");

    if (!email.trim() || !pass) {
      setMessage("Enter Email and Password!");
      return;
    }

    if (isSignup) {
      if (!name.trim()) {
        setMessage("Enter your Name!");
        return;
      }

      if (pass.length < 6) {
        setMessage("Password must be at least 6 characters!");
        return;
      }

      if (pass !== confirm) {
        setMessage("Passwords do not match!");
        return;
      }
    }

    setLoading(true);

    try {
      if (isSignup) {
        const result = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          pass
        );

        await updateProfile(result.user, {
          displayName: name.trim()
        });

        await signOut(auth);

        setIsSignup(false);
        setName("");
        setPass("");
        setConfirm("");

        setSuccess("Account created! Please Login.");

      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          pass
        );

        navigate("/home");
      }

    } catch (error) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setMessage("Invalid Email or Password!");

      } else if (error.code === "auth/email-already-in-use") {
        setMessage("Email Already Registered!");

      } else if (error.code === "auth/weak-password") {
        setMessage("Password must be at least 6 characters!");

      } else if (error.code === "auth/operation-not-allowed") {
        setMessage("Enable Email/Password in Firebase!");

      } else if (error.code === "auth/invalid-email") {
        setMessage("Enter a valid Email Address!");

      } else {
        setMessage("Something went wrong. Please try again.");
        console.error(error);
      }

    } finally {
      setLoading(false);
    }
  }

  // Forgot Password
  async function forgotPassword() {
    setMessage("");
    setSuccess("");

    if (!email.trim()) {
      setMessage("Enter your Email first!");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSuccess("Password reset link sent! Check your email.");

    } catch (error) {
      if (error.code === "auth/user-not-found") {
        setMessage("This Email is not registered!");

      } else if (error.code === "auth/invalid-email") {
        setMessage("Enter a valid Email Address!");

      } else {
        setMessage("Unable to send reset link. Try again.");
        console.error(error);
      }

    } finally {
      setLoading(false);
    }
  }

  // Google Login
  async function googleLogin() {
    setMessage("");
    setSuccess("");
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);
      navigate("/home");

    } catch (error) {
      if (error.code === "auth/operation-not-allowed") {
        setMessage("Enable Google Login in Firebase!");

      } else if (error.code === "auth/popup-closed-by-user") {
        setMessage("Google Login was cancelled!");

      } else {
        setMessage("Google Login failed. Please try again.");
        console.error(error);
      }

    } finally {
      setLoading(false);
    }
  }

  // Switch Login / Signup
  function changeMode(e) {
    e.preventDefault();

    setIsSignup(!isSignup);
    setMessage("");
    setSuccess("");
    setName("");
    setPass("");
    setConfirm("");
  }

  return (
    <div className="logbox">

      <video
        src={back}
        autoPlay
        muted
        loop
        playsInline
        className="video-btn"
      />

      <form className="log-form" onSubmit={log}>

        <h1>{isSignup ? "Create Account" : "Login Form"}</h1>

        {isSignup && (
          <div className="input-row">
            <label>Name:</label>

            <input
              type="text"
              className="email"
              placeholder="Enter your Name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="input-row">
          <label>Email Id:</label>

          <input
            type="email"
            className="email"
            placeholder="Enter your Email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-row">
          <label>Password:</label>

          <div className="password-field">
            <input
              type="password"
              className="pass"
              placeholder="Enter your Password..."
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
            />

            <div className="message-slot">
              {message && (
                <p className="login-error">{message}</p>
              )}

              {success && (
                <p className="login-success">{success}</p>
              )}
            </div>
          </div>
        </div>

        {isSignup && (
          <div className="input-row">
            <label>Confirm:</label>

            <input
              type="password"
              className="pass"
              placeholder="Confirm Password..."
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>
        )}

        {!isSignup && (
          <a
            href="#forget-password"
            className="forget"
            onClick={(e) => {
              e.preventDefault();
              forgotPassword();
            }}
          >
            Forgot password?
          </a>
        )}

        <button
          type="submit"
          className="login-btn"
          disabled={loading}
        >
          {loading ? (
            <span className="spin">
              <Spin size="small" />
              <span className="load">Loading...</span>
            </span>
          ) : isSignup ? "Create Account" : "Login"}
        </button>

        <h5 className="new-account">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <a
            href="#account"
            className="create"
            onClick={changeMode}
          >
            {isSignup ? "Login" : "Create New Account"}
          </a>
        </h5>

        {!isSignup && (
          <div className="google-btn">
            <button
              type="button"
              className="google-login-btn"
              onClick={googleLogin}
              disabled={loading}
            >
              <span className="google-icon">G</span>
              Sign in with Google
            </button>
          </div>
        )}

      </form>
    </div>
  );
}
