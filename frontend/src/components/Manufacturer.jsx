import { useState, useEffect } from "react";

export default function Manufacturer({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    brand: "",
    price: "",
    secret: ""
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // scroll lock
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert("Error connecting backend");
    }

    setLoading(false);
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose} //  outside click close
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999
      }}
    >
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()} //  prevent close inside
        style={{
          background: "#111",
          padding: "25px",
          borderRadius: "10px",
          width: "350px",
          maxWidth: "90%",
          color: "#fff",
          position: "relative"
        }}
      >
        <button
          className="close-btn"
          onClick={onClose}
          style={{
            position: "absolute",
            top: "10px",
            right: "12px",
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: "18px",
            cursor: "pointer"
          }}
        >
          ✕
        </button>

        <h2>Register Product</h2>

        {!result ? (
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Product Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              placeholder="Brand"
              value={form.brand}
              onChange={(e) => setForm({ ...form, brand: e.target.value })}
              required
            />

            <input
              placeholder="Price"
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />

            <input
              placeholder="Secret Key"
              type="password"
              value={form.secret}
              onChange={(e) => setForm({ ...form, secret: e.target.value })}
              required
            />

            <button type="submit">
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        ) : (
          <div className="result-box">
            <p> Product Registered</p>
            <p>Hash: {result.product_hash?.slice(0, 10)}...</p>

            {result.qr_data_uri && (
              <img src={result.qr_data_uri} alt="QR" />
            )}
          </div>
        )}
      </div>
    </div>
  );
}