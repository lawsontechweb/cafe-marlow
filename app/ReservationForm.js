"use client";

import { useState } from "react";

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-two">
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" required />
        </div>
        <div className="form-row">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" required />
        </div>
      </div>
      <div className="form-three">
        <div className="form-row">
          <label htmlFor="date">Date</label>
          <input id="date" type="date" required />
        </div>
        <div className="form-row">
          <label htmlFor="time">Time</label>
          <input id="time" type="time" required />
        </div>
        <div className="form-row">
          <label htmlFor="party">Party size</label>
          <select id="party">
            <option>2</option>
            <option>3</option>
            <option>4</option>
            <option>5+</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <label htmlFor="notes">Special requests</label>
        <textarea
          id="notes"
          rows="2"
          placeholder="Allergies, occasion, seating preference..."
        />
      </div>
      <button type="submit" className="submit-btn">
        Reserve Table
      </button>
      {submitted && (
        <p className="form-note">
          Thanks — this is a demo form. On the live site, this connects to
          email/a reservation system automatically.
        </p>
      )}
    </form>
  );
}
