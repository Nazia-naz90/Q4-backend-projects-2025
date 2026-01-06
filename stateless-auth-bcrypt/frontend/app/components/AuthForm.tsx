"use client";
import { useState } from "react";
import LoginForm from "./login/LoginForm";
import SignupForm from "./signup/SignupForm";
import HomePage from "./home/HomePage"; // Assuming a Home Page after successful authentication

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false); // New state for authentication

  const handleMessage = (msg) => {
    setMessage(msg);
    // If login is successful, set isAuthenticated to true
    if (msg.includes("Welcome to website") || msg.includes("Login successful")) {
      setIsAuthenticated(true);
    }
  };

  const switchMode = () => {
    setIsLogin((prev) => !prev);
    setMessage(""); // Clear message when switching modes
  };

  const handleLogout = () => {
    // In a real application, you would also call the backend logout endpoint here
    setIsAuthenticated(false);
    setMessage("You have been logged out.");
    setIsLogin(true); // Go back to login form
  };

  if (isAuthenticated) {
    return <HomePage onMessage={handleLogout} />; // Render HomePage if authenticated
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-cyan-500">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 bg-opacity-75 rounded-lg shadow-lg">
        <div className="flex justify-center">
          <div className="w-20 h-20 border-2 border-cyan-300 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-cyan-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
              ></path>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
              ></path>
            </svg>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-white">
          {isLogin ? "USER LOGIN" : "USER SIGNUP"}
        </h2>
        {isLogin ? (
          <LoginForm onMessage={handleMessage} />
        ) : (
          <SignupForm onMessage={handleMessage} />
        )}
        {message && (
          <p
            className={`text-center text-sm ${
              message.includes("successful") || message.includes("Welcome")
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}
        <div className="text-center">
          <button
            onClick={switchMode}
            className="text-sm text-cyan-400 hover:text-cyan-300"
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;