import React, { useState, useEffect } from "react";
import "./App.css";
import Admin from "./Admin";
import User from "./User";

function App() {
  const [coupons, setCoupons] = useState([]);
  const [activeTab, setActiveTab] = useState("admin");

  // Load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("coupons")) || [];
    setCoupons(stored);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("coupons", JSON.stringify(coupons));
  }, [coupons]);

  return (
    <div className="container">
      {/* Title */}
      <h1 className="title">Coupon Management System</h1>

      {/* Tabs */}
      <div className="tabs">
        <span
          className={activeTab === "admin" ? "active" : ""}
          onClick={() => setActiveTab("admin")}
        >
          Admin
        </span>

        <span
          className={activeTab === "user" ? "active" : ""}
          onClick={() => setActiveTab("user")}
        >
          Apply Coupon
        </span>
      </div>

      {activeTab === "admin" ? (
        <Admin coupons={coupons} setCoupons={setCoupons} />
      ) : (
        <User coupons={coupons} />
      )}
    </div>
  );
}

export default App;
