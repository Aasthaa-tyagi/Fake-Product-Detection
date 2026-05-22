import { useState } from "react";

export default function LoginModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    console.log({ name, email });
    onClose(); // close after submit
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Connect Wallet</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Continue</button>
        </form>

        <button className="close-btn" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}