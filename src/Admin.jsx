import React, { useState } from "react";

function Admin({ coupons, setCoupons }) {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [expiry, setExpiry] = useState("");

  const addCoupon = () => {
    if (!code || !discount || !expiry) {
      alert("Fill all fields");
      return;
    }

    const newCoupon = {
      code: code.toUpperCase(),
      discount: parseInt(discount),
      expiry,
    };

    setCoupons([...coupons, newCoupon]);
    setCode("");
    setDiscount("");
    setExpiry("");
  };

  const deleteCoupon = (couponCode) => {
    setCoupons(coupons.filter((c) => c.code !== couponCode));
  };

  return (
    <>
      <div className="card">
        <h2>Create Coupon</h2>

        <input
          placeholder="Coupon Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <input
          type="number"
          placeholder="Discount %"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
        />

        <input
          type="date"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />

        <button onClick={addCoupon}>Add Coupon</button>
      </div>

      <div className="card">
        <h2>Available Coupons</h2>

        {coupons.length === 0 ? (
          <p>No coupons</p>
        ) : (
          coupons.map((c, index) => (
            <div key={index} className="coupon-item">
              <span>
                {c.code} - {c.discount}% (Exp: {c.expiry})
              </span>
              <button onClick={() => deleteCoupon(c.code)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Admin;