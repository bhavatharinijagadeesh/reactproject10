import React, { useState } from "react";

function User({ coupons }) {
  const [enteredCode, setEnteredCode] = useState("");
  const [total] = useState(1000);
  const [finalAmount, setFinalAmount] = useState(1000);
  const [message, setMessage] = useState("");

  const applyCoupon = () => {
    const coupon = coupons.find(
      (c) => c.code === enteredCode.toUpperCase()
    );

    if (!coupon) {
      setMessage("❌ Invalid Coupon");
      setFinalAmount(total);
      return;
    }

    if (new Date(coupon.expiry) < new Date()) {
      setMessage("⚠️ Coupon Expired");
      setFinalAmount(total);
      return;
    }

    const discountAmount = (total * coupon.discount) / 100;
    setFinalAmount(total - discountAmount);
    setMessage("✅ Coupon Applied");
  };

  return (
    <div className="card">
      <h2>Apply Coupon</h2>

      <p>Total Amount: ₹{total}</p>

      <input
        placeholder="Enter Coupon Code"
        value={enteredCode}
        onChange={(e) => setEnteredCode(e.target.value)}
      />

      <button onClick={applyCoupon}>Apply Coupon</button>

      <p>{message}</p>

      <h3>Final Amount: ₹{finalAmount}</h3>
    </div>
  );
}

export default User;