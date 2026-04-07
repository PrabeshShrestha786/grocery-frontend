import { useCart } from "../context/CartContext";
import "../styles.css";

const ITEMS = [
  { name: "Apple", img: "https://cdn-icons-png.flaticon.com/512/415/415733.png" },
  { name: "Milk", img: "https://cdn-icons-png.flaticon.com/512/3050/3050153.png" },
  { name: "Bread", img: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png" },
  { name: "Eggs", img: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png" },
  { name: "Rice", img: "https://cdn-icons-png.flaticon.com/512/2909/2909760.png" }
];

export default function Dashboard() {
  const { addItem } = useCart();

  return (
    <div className="container">
      <h1>🛒 Grocery Store</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        gap: "20px"
      }}>
        {ITEMS.map((item, i) => (
          <div className="card" key={i}>
            <img src={item.img} style={{ width: "100px", margin: "auto", display: "block" }} />
            <h3 style={{ textAlign: "center" }}>{item.name}</h3>
            <button className="button" onClick={() => addItem(item.name)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
