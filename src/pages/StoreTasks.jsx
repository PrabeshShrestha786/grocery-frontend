import { useEffect, useState } from "react";
import { getStoreTasks, getOrderById } from "../services/api";
import "../styles.css";

export default function StoreTasks() {
  const [tasks, setTasks] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getStoreTasks();

        console.log("TASKS RAW:", res.data);

        const data = res.data?.data || res.data || [];

        const sorted = [...data].sort(
          (a, b) =>
            new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)
        );

        setTasks(sorted);
      } catch (err) {
        console.error("Tasks error:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleClick = async (orderId) => {
    try {
      const res = await getOrderById(orderId);

      console.log("FULL RESPONSE:", res);

      const order =
        res.data?.data ||
        res.data ||
        res;

      setSelectedOrder(order);
    } catch (err) {
      console.error("Order fetch error:", err);
    }
  };

  return (
    <div className="container">
      <h1>🧾 Store Tasks</h1>

      <div className="grid">
        {tasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          tasks.map((t) => (
            <div
              className="card"
              key={t.id || t.orderId}
              style={{ cursor: "pointer" }}
              onClick={() => handleClick(t.orderId)}
            >
              <h3>Order: {t.orderId}</h3>

              <p>
                Status:{" "}
                <span style={{ color: "purple" }}>
                  {t.taskState || t.status}
                </span>
              </p>
            </div>
          ))
        )}
      </div>

      {selectedOrder && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div className="card" style={{ width: "400px" }}>
            <h2>🛒 Order Details</h2>

            <p>
              <strong>Customer:</strong>{" "}
              {selectedOrder.customer || "Unknown"}
            </p>

            <h3>Items:</h3>

            <ul>
              {Array.isArray(selectedOrder?.items) &&
                selectedOrder.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
            </ul>

            <button
              className="button"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
