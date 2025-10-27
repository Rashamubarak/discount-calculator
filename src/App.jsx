import React, { useState } from 'react';
import './App.css';

function App() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);

  const calculateDiscount = () => {
    const p = parseFloat(price);
    const d = parseFloat(discount);

    if (isNaN(p) || isNaN(d)) {
      alert('Please enter valid numbers!');
      return;
    }

    const amount = (p * d) / 100;
    const final = p - amount;

    setDiscountAmount(amount.toFixed(2));
    setFinalPrice(final.toFixed(2));
  };

  const clearFields = () => {
    setPrice('');
    setDiscount('');
    setDiscountAmount(0);
    setFinalPrice(0);
  };

  return (
    <div className="app-container">
      <h1> Discount Calculator</h1>
      <div className="input-section">
        <label>Original Price (₹)</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price"
        />

        <label>Discount (%)</label>
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          placeholder="Enter discount %"
        />

        <div className="button-section">
          <button onClick={calculateDiscount}>Calculate</button>
          <button className="clear" onClick={clearFields}>Clear</button>
        </div>
      </div>

      <div className="result-section">
        <p>Discount Amount: <strong>₹{discountAmount}</strong></p>
        <p>Final Price: <strong>₹{finalPrice}</strong></p>
      </div>
    </div>
  );
}

export default App;
