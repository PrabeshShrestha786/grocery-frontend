import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { submitOrder } from "../services/api";

export default function Navbar() {
  const { cart, removeItem, clearCart } = useCart();
  const [open, setOpen] = useState(false);
  const [customer, setCustomer] = useState("");

  const handleSubmit = async () => {
    if (!customer || cart.length === 0) {
      alert("Enter customer and add items");
      return;
    }

    await submitOrder({
      orderId: Date.now().toString(),
      customer,
      items: cart,
      storeId: "store-001"
    });

    alert("✅ Order submitted!");
    clearCart();
    setOpen(false);
    setCustomer("");
  };

  return (
    <>
      <nav style={{
        padding: "15px",
        background: "#7c3aed",
        color: "white",
        display: "flex",
        justifyContent: "space-between"
      }}>
        <div>
          <Link style={{ color: "white", marginRight: "20px" }} to="/">Dashboard</Link>
          <Link style={{ color: "white", marginRight: "20px" }} to="/orders">Orders</Link>
          <Link style={{ color: "white" }} to="/tasks">Tasks</Link>
        </div>

        <div style={{ cursor: "pointer" }} onClick={() => setOpen(true)}>
          🧺 Cart ({cart.length})
        </div>
      </nav>

      {/* CART MODAL */}
      {open && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "10px", width: "300px" }}>
            <h2>🛒 Your Basket</h2>

            <input
              placeholder="Customer Name"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              style={{ width: "100%", marginBottom: "10px" }}
            />

            {cart.length === 0 && <p>No items</p>}

            {cart.map((item, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between" }}>
                {item}
                <button onClick={() => removeItem(i)}>❌</button>
              </div>
            ))}

            <br />

            <button onClick={clearCart}>Clear</button>
            <button onClick={() => setOpen(false)}>Close</button>
            <button className="button" onClick={handleSubmit}>
              Submit Order
            </button>
          </div>
        </div>
      )}
    </>
  );
}
