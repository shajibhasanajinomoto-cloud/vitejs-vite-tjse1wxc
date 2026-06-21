import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue, update } from "firebase/database";

// Firebase Configuration
// দ্রষ্টব্য: আপনার আসল Firebase URLটি জানা থাকলে নিচের ফাকা কোটেশনের "" ভেতর সেটি বসাতে পারেন।
const firebaseConfig = {
  databaseURL: "https://abl-multi-product-default-rtdb.firebaseio.com" 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setUser({ email });
    }
  };

  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh", 
      backgroundColor: "#1a202c", 
      color: "white",
      fontFamily: "sans-serif"
    }}>
      {!user ? (
        <div style={{ backgroundColor: "#2d3748", padding: "40px", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", width: "320px" }}>
          <h2 style={{ textAlign: "center", marginBottom: "24px", color: "#63b3ed" }}>ABL Realtime System</h2>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "14px" }}>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #4a5568", backgroundColor: "#1a202c", color: "white", boxSizing: "border-box" }} 
                required 
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "14px" }}>Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #4a5568", backgroundColor: "#1a202c", color: "white", boxSizing: "border-box" }} 
                required 
              />
            </div>
            <button type="submit" style={{ width: "100%", padding: "12px", borderRadius: "4px", border: "none", backgroundColor: "#3182ce", color: "white", fontWeight: "bold", cursor: "pointer", marginTop: "10px" }}>
              Log In
            </button>
          </form>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <h1 style={{ color: "#48bb78" }}>Welcome to ABL Performance Dashboard!</h1>
          <p>Logged in as: {user.email}</p>
          <button onClick={() => setUser(null)} style={{ padding: "10px 20px", marginTop: "20px", borderRadius: "4px", border: "none", backgroundColor: "#e53e3e", color: "white", cursor: "pointer" }}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;