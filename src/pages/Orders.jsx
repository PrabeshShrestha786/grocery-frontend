import { useEffect, useState } from "react";
import { getOrders } from "../services/api";
import "../styles.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getOrders();

        console.log("ORDERS RAW:", res.data);

        // 🔥 FIX: handle different API shapes
        const data = res.data?.data || res.data || [];

        const sorted = [...data].sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);

          if (!isNaN(dateA) && !isNaN(dateB)) {
            return dateB - dateA;
          }

          return String(b.orderId).localeCompare(String(a.orderId));
        });

        setOrders(sorted);
      } catch (err) {
        console.error("Orders error:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>📦 Orders</h1>

      <div className="grid">
        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((o) => (
            <div className="card" key={o.id || o.orderId}>
              <h3>{o.customer || "Unknown Customer"}</h3>
              <p><strong>ID:</strong> {o.orderId}</p>

              <p>
                <strong>Status:</strong>{" "}
                <span style={{
                  color:
                    o.status === "completed" ? "green" :
                    o.status === "pending" ? "orange" :
                    "gray"
                }}>
                  {o.status || "N/A"}
                </span>
              </p>

              {o.createdAt && (
                <p style={{ fontSize: "12px", color: "gray" }}>
                  {new Date(o.createdAt).toLocaleString()}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}