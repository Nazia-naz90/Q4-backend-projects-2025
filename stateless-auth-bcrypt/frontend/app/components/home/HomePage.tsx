"use client";
import React from "react";

const HomePage = ({ onMessage }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-cyan-500">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 bg-opacity-75 rounded-lg shadow-lg text-white text-center">
        <h2 className="text-2xl font-bold">Welcome to the Home Page!</h2>
        <p>You have successfully logged in.</p>
        <button
          onClick={() => onMessage("Logged out successfully!")} // Placeholder for actual logout logic
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default HomePage;
