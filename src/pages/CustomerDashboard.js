import { useState, useEffect, useCallback } from "react"; // 🔴 Import React Hooks
import { Link, useNavigate } from "react-router-dom"; // Import navigation tools

function CustomerDashboard() { // Customer dashboard component

  const navigate = useNavigate(); // Navigate between pages

  const [orders, setOrders] = useState([]); // 🔴 Store customer orders
  const [loading, setLoading] = useState(true); // Loading status
  const [error, setError] = useState(""); // Error message

  const fetchOrders = useCallback(async () => { // 🔴 Retrieve customer orders

    setLoading(true); // Start loading
    setError(""); // Clear previous error

    try {

      const response = await fetch(
        "https://delicious-bites-phase2-production.up.railway.app/api/my-orders", // 🔴 GET customer orders API
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}` // 🔴 Send JWT
          }
        }
      );

      if (response.status === 401) { // Check authentication

        localStorage.removeItem("token"); // Remove invalid token
        localStorage.removeItem("user"); // Remove user information

        navigate("/login", { replace: true }); // Redirect to login

        return;

      }

      if (!response.ok) {

        throw new Error("Unable to retrieve orders");

      }

      const data = await response.json(); // 🔴 Convert JSON into JavaScript data

      setOrders(data); // 🔴 Update order state

    } catch (error) {

      setError(error.message); // Display error

    } finally {

      setLoading(false); // Stop loading

    }

  }, [navigate]);

  useEffect(() => { // 🔴 Run effect when dashboard opens

    fetchOrders(); // Retrieve active orders

  }, [fetchOrders]);

  return ( // Return JSX

    <div style={styles.page}>

      <div style={styles.container}>

        <div style={styles.header}>

          <h1 style={styles.heading}>My Orders</h1>

          <button
            style={styles.button}
            onClick={fetchOrders} // 🔴 Refresh customer orders
            disabled={loading}
          >
            ↻ Refresh
          </button>

        </div>

        {loading && <p>Loading orders...</p>} {/* Conditional rendering */}

        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && orders.length === 0 && ( // Check empty order list

          <div style={styles.empty}>

            <h1>🍽️</h1>

            <h2>No Active Orders</h2>

            <p>Choose your favorite meals from our menu.</p>

            <Link to="/menu" style={styles.menuButton}>
              Browse Menu →
            </Link>

          </div>

        )}

        {orders.map((order) => ( // 🔴 Loop through active orders

          <div key={order.id} style={styles.card}>

            <div style={styles.header}>

              <h2>Order #{order.id}</h2>

              <span style={{
                ...styles.badge,
                background: order.status === "Preparing"
                  ? "#fff3cd" // Orange background
                  : "#d1e7dd", // Green background

                color: order.status === "Preparing"
                  ? "#965b00"
                  : "#146c43"
              }}>

                {order.status === "Preparing"
                  ? "👨‍🍳 Preparing"
                  : "🛵 Out for Delivery"}

              </span>

            </div>

            <p style={styles.date}>

              {new Date(order.created_at).toLocaleString()}

            </p>

            <h3>Order Items</h3>

            {order.items?.map((item) => ( // 🔴 Display related food items

              <div key={item.food_id} style={styles.itemRow}>

                <span>{item.name} × {item.quantity}</span>

                <strong>

                  ${(Number(item.price) * item.quantity).toFixed(2)}

                </strong>

              </div>

            ))}

            <h2 style={styles.total}>

              Total: ${Number(order.total).toFixed(2)}

            </h2>

            <div style={styles.infoBox}>

              <h3>Delivery Information</h3>

              <p><strong>Phone:</strong> {order.phone}</p>

              <p><strong>Address:</strong> {order.address}</p>

              <p><strong>Payment:</strong> {order.payment_method}</p>

              {order.notes && (

                <p><strong>Notes:</strong> {order.notes}</p>

              )}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

// ==========================================
// CSS STYLES
// ==========================================

const styles = {

  page: {
    background: "#f4f6f8", // Page background
    minHeight: "90vh", // Page height
    padding: "30px 20px" // Inner spacing
  },

  container: {
    maxWidth: "850px", // Maximum width
    margin: "auto" // Center content
  },

  heading: {
    color: "#1f5068" // Heading color
  },

  header: {
    display: "flex", // Horizontal layout
    justifyContent: "space-between", // Separate elements
    alignItems: "center", // Vertical alignment
    flexWrap: "wrap", // Responsive wrapping
    gap: "10px" // Element spacing
  },

  card: {
    background: "white", // Card background
    padding: "25px", // Inner spacing
    borderRadius: "14px", // Rounded corners
    marginTop: "20px", // Upper spacing
    boxShadow: "0 3px 12px #00000012", // Card shadow
    overflowWrap: "anywhere" // Wrap long addresses
  },

  badge: {
    padding: "10px 18px", // Badge spacing
    borderRadius: "25px", // Rounded badge
    fontWeight: "bold", // Bold text
    fontSize: "15px" // Text size
  },

  date: {
    color: "#777", // Gray date
    fontSize: "14px" // Date size
  },

  itemRow: {
    display: "flex", // Horizontal items
    justifyContent: "space-between", // Separate food and price
    padding: "12px 0", // Vertical spacing
    borderBottom: "1px solid #eee" // Divider
  },

  total: {
    textAlign: "right", // Align total right
    color: "#198754" // Green price
  },

  infoBox: {
    background: "#f4f6f8", // Light background
    padding: "15px", // Inner spacing
    borderRadius: "8px" // Rounded corners
  },

  button: {
    background: "#1f5068", // Blue button
    color: "white", // White text
    padding: "12px 18px", // Button spacing
    border: "none", // Remove border
    borderRadius: "7px", // Rounded corners
    cursor: "pointer" // Hand cursor
  },

  empty: {
    background: "white", // White background
    textAlign: "center", // Center contents
    padding: "45px", // Inner spacing
    borderRadius: "12px", // Rounded corners
    marginTop: "20px" // Upper spacing
  },

  menuButton: {
    display: "inline-block", // Display link as button
    background: "#1f5068", // Blue background
    color: "white", // White text
    padding: "13px 20px", // Button spacing
    borderRadius: "7px", // Rounded corners
    textDecoration: "none", // Remove underline
    marginTop: "10px" // Upper spacing
  }

};

export default CustomerDashboard; // 🔴 Export component