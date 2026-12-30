import { useState, useEffect, useCallback } from "react"; // 🔴 Import React Hooks
import { useNavigate } from "react-router-dom"; // Import navigation hook

const API = "https://delicious-bites-phase2-production.up.railway.app/api"; // 🔴 Backend API
const SERVER = "https://delicious-bites-phase2-production.up.railway.app"; // Image server

const nextStatus = { // Define available order transitions

  Preparing: "Out for delivery",

  "Out for delivery": "Delivered"

};

const statusColors = { // Status badge colors

  Preparing: "#d97706",

  "Out for delivery": "#198754",

  Delivered: "#1f5068",

  Cancelled: "#dc3545"

};

function getImageUrl(image) { // Retrieve food image URL

  if (!image) return "";

  if (image.startsWith("/uploads/")) {

    return `${SERVER}${image}`;

  }

  if (image.startsWith("food-")) {

    return `${SERVER}/uploads/${encodeURIComponent(image)}`;

  }

  return `${process.env.PUBLIC_URL}/images/${encodeURIComponent(image)}`;

}

function AdminDashboard() { // Create admin component

  const navigate = useNavigate(); // Navigation function

  const [foods, setFoods] = useState([]); // 🔴 Store food data
  const [orders, setOrders] = useState([]); // Store orders
  const [stats, setStats] = useState(null); // Store statistics

  const [activeTab, setActiveTab] = useState("orders"); // Selected tab
  const [orderFilter, setOrderFilter] = useState("active"); // Selected filter

  const [name, setName] = useState(""); // Food name
  const [description, setDescription] = useState(""); // Food description
  const [price, setPrice] = useState(""); // Food price
  const [image, setImage] = useState(""); // Food image
  const [editingId, setEditingId] = useState(null); // 🔴 Selected food ID

  const [loading, setLoading] = useState(true); // Loading status
  const [saving, setSaving] = useState(false); // Saving status
  const [uploading, setUploading] = useState(false); // Upload status
  const [message, setMessage] = useState(""); // Interface message
  const [success, setSuccess] = useState(false); // Success status

  // ==========================================
  // API REQUEST
  // ==========================================

  const apiRequest = useCallback(async (path, options = {}) => {

    const isFile = options.body instanceof FormData; // Check file upload

    const response = await fetch(`${API}${path}`, { // 🔴 Send HTTP request

      ...options, // Include method and body

      headers: {

        ...(isFile ? {} : { "Content-Type": "application/json" }),

        Authorization: `Bearer ${localStorage.getItem("token")}` // 🔴 Send JWT

      }

    });

    if (response.status === 401) { // Check token validity

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login", { replace: true });

      throw new Error("Please login again");

    }

    const data = await response.json(); // 🔴 Parse JSON response

    if (!response.ok) {

      throw new Error(data.message || "Request failed");

    }

    return data; // Return response information

  }, [navigate]);

  // ==========================================
  // 🔴 READ DATABASE INFORMATION
  // ==========================================

  const loadDashboard = useCallback(async () => {

    setLoading(true); // Start loading

    try {

      const [foodData, orderData, statsData] = await Promise.all([ // 🔴 Concurrent GET requests

        apiRequest("/foods"), // Retrieve food records

        apiRequest("/admin/orders"), // Retrieve customer orders

        apiRequest("/admin/stats") // Retrieve statistics

      ]);

      setFoods(foodData); // Update food state
      setOrders(orderData); // Update order state
      setStats(statsData); // Update statistics

    } catch (error) {

      setSuccess(false);
      setMessage(error.message);

    } finally {

      setLoading(false);

    }

  }, [apiRequest]);

  useEffect(() => { // 🔴 Load data when dashboard opens

    loadDashboard();

  }, [loadDashboard]);

  // ==========================================
  // RESET FORM
  // ==========================================

  function resetForm() {

    setName(""); // Clear name
    setDescription(""); // Clear description
    setPrice(""); // Clear price
    setImage(""); // Clear image
    setEditingId(null); // Exit editing mode

  }

  // ==========================================
  // UPLOAD IMAGE
  // ==========================================

  async function handleImageUpload(e) {

    const file = e.target.files[0]; // Retrieve selected file

    if (!file) return;

    setUploading(true);
    setMessage("");

    try {

      const formData = new FormData(); // 🔴 Create file request

      formData.append("image", file); // Attach selected image

      const data = await apiRequest("/upload", {

        method: "POST", // Upload image

        body: formData

      });

      setImage(data.filename || data.image); // Store filename

      setSuccess(true);
      setMessage("Image uploaded successfully");

    } catch (error) {

      setSuccess(false);
      setMessage(error.message);

    } finally {

      setUploading(false);

    }

  }

  // ==========================================
  // 🔴 CREATE AND UPDATE FOOD
  // ==========================================

  async function handleSubmit(e) {

    e.preventDefault(); // 🔴 Prevent page reload

    if (saving || uploading) return;

    if (!name.trim() || !Number.isFinite(Number(price)) || Number(price) <= 0) {

      setSuccess(false);
      setMessage("Enter a valid name and price");

      return;

    }

    setSaving(true);

    try {

      const path = editingId ? `/foods/${editingId}` : "/foods"; // Choose API

      const data = await apiRequest(path, {

        method: editingId ? "PUT" : "POST", // 🔴 UPDATE or CREATE

        body: JSON.stringify({ // 🔴 Convert form data into JSON

          name: name.trim(),

          description: description.trim(),

          price: Number(price),

          image: image

        })

      });

      setSuccess(true);
      setMessage(data.message);

      resetForm(); // Clear form

      await loadDashboard(); // Refresh database information

    } catch (error) {

      setSuccess(false);
      setMessage(error.message);

    } finally {

      setSaving(false);

    }

  }

  // ==========================================
  // EDIT FOOD
  // ==========================================

  function handleEdit(food) {

    setEditingId(food.id); // 🔴 Store selected food ID
    setName(food.name); // Load existing name
    setDescription(food.description || ""); // Load description
    setPrice(food.price); // Load price
    setImage(food.image || ""); // Load image

    window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to form

  }

  // ==========================================
  // 🔴 DELETE FOOD
  // ==========================================

  async function handleDelete(id) {

    if (!window.confirm("Delete this food item?")) return;

    setSaving(true);

    try {

      const data = await apiRequest(`/foods/${id}`, {

        method: "DELETE" // 🔴 Delete database record

      });

      setSuccess(true);
      setMessage(data.message);

      if (editingId === id) resetForm();

      await loadDashboard();

    } catch (error) {

      setSuccess(false);
      setMessage(error.message);

    } finally {

      setSaving(false);

    }

  }

  // ==========================================
  // 🔴 UPDATE ORDER STATUS
  // ==========================================

  async function updateOrderStatus(id, status) {

    if (!window.confirm(`Change order #${id} to ${status}?`)) return;

    setSaving(true);

    try {

      const data = await apiRequest(`/admin/orders/${id}/status`, {

        method: "PUT", // 🔴 Update order status

        body: JSON.stringify({ status }) // Send new status

      });

      setSuccess(true);
      setMessage(data.message);

      await loadDashboard(); // Refresh dashboard

    } catch (error) {

      setSuccess(false);
      setMessage(error.message);

    } finally {

      setSaving(false);

    }

  }

  // ==========================================
  // FILTER ORDERS
  // ==========================================

  const filteredOrders = orders.filter((order) => { // 🔴 Filter order records

    if (orderFilter === "all") return true;

    if (orderFilter === "active") {

      return order.status === "Preparing" ||
             order.status === "Out for delivery";

    }

    return order.status === orderFilter;

  });

  const statistics = [ // Store dashboard statistics

    ["🍔 Menu Items", stats?.totalFoods],

    ["👥 Customers", stats?.totalCustomers],

    ["📦 Total Orders", stats?.totalOrders],

    ["🛵 Active Orders", stats?.activeOrders],

    ["✅ Delivered", stats?.deliveredOrders],

    ["💰 Revenue", stats ? `$${Number(stats.totalRevenue).toFixed(2)}` : "—"]

  ];

  // ==========================================
  // ADMIN INTERFACE
  // ==========================================

  return (

    <div style={styles.page}>

      <h1 style={styles.heading}>Admin Dashboard</h1>

      <div style={styles.statsGrid}>

        {statistics.map(([label, value]) => ( // 🔴 Dynamically display statistics

          <div key={label} style={styles.statCard}>

            <h3>{label}</h3>

            <h2>{value ?? "—"}</h2>

          </div>

        ))}

      </div>

      <div style={styles.tabs}>

        <button
          style={styles.button}
          onClick={() => setActiveTab("orders")}
        >
          Manage Orders
        </button>

        <button
          style={styles.button}
          onClick={() => setActiveTab("menu")}
        >
          Manage Menu
        </button>

        <button
          style={styles.button}
          onClick={loadDashboard}
          disabled={loading || saving}
        >
          ↻ Refresh
        </button>

      </div>

      {message && ( // 🔴 Conditional rendering

        <div style={{
          ...styles.message,
          background: success ? "#d1e7dd" : "#f8d7da",
          color: success ? "#146c43" : "#842029"
        }}>

          {message}

        </div>

      )}

      {loading && <p>Loading dashboard...</p>}

      {activeTab === "orders" && ( // Display manage orders section

        <div>

          <div style={styles.header}>

            <h2>Customer Orders ({filteredOrders.length})</h2>

            <select
              style={styles.input}
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
            >

              <option value="active">Active Orders</option>

              <option value="Preparing">Preparing</option>

              <option value="Out for delivery">Out for Delivery</option>

              <option value="Delivered">Delivered</option>

              <option value="all">All Orders</option>

            </select>

          </div>

          {!loading && filteredOrders.length === 0 && (

            <p>No orders found.</p>

          )}

          <div style={styles.ordersGrid}>

            {filteredOrders.map((order) => ( // 🔴 Display customer orders

              <div key={order.id} style={styles.card}>

                <div style={styles.header}>

                  <h2>Order #{order.id}</h2>

                  <span style={{
                    ...styles.badge,
                    background: statusColors[order.status] || "#777"
                  }}>

                    {order.status}

                  </span>

                </div>

                <p style={{ color: "#777" }}>

                  {new Date(order.created_at).toLocaleString()}

                </p>

                <div style={styles.infoBox}>

                  <p><strong>Name:</strong> {order.customer_name}</p>

                  <p><strong>Email:</strong> {order.customer_email}</p>

                  <p><strong>Phone:</strong> {order.phone}</p>

                  <p><strong>Address:</strong> {order.address}</p>

                  <p><strong>Payment:</strong> {order.payment_method}</p>

                  {order.notes && <p><strong>Notes:</strong> {order.notes}</p>}

                </div>

                <h3>Order Items</h3>

                {order.items?.map((item) => ( // Display related items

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

                {nextStatus[order.status] && ( // Show available next action

                  <button
                    style={styles.greenButton}
                    disabled={saving}
                    onClick={() => updateOrderStatus(
                      order.id,
                      nextStatus[order.status]
                    )}
                  >

                    {order.status === "Preparing"
                      ? "🛵 Mark as Out for Delivery"
                      : "✅ Mark as Delivered"}

                  </button>

                )}

                {order.status === "Delivered" && (

                  <p style={{ color: "green" }}>✓ Successfully delivered</p>

                )}

              </div>

            ))}

          </div>

        </div>

      )}

      {/* ==================================
          FOOD MANAGEMENT
      ================================== */}

      {activeTab === "menu" && (

        <div>

          <div style={styles.card}>

            <h2>{editingId ? "Edit Food" : "Add New Food"}</h2>

            <form onSubmit={handleSubmit} style={styles.form}> {/* 🔴 Form submission */}

              <label>Food Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={styles.input}
                maxLength={100}
                required
              />

              <label>Description</label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={styles.input}
                rows={3}
              />

              <label>Price ($)</label>

              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                min="0.01"
                step="0.01"
                style={styles.input}
                required
              />

              <label>Food Image</label>

              <input
                key={`${editingId ?? "new"}-${image}`}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                style={styles.input}
                disabled={saving || uploading}
              />

              {uploading && <p>Uploading image...</p>}

              {image && (

                <div>

                  <img
                    src={getImageUrl(image)}
                    alt="Food preview"
                    style={styles.previewImage}
                  />

                  <button
                    type="button"
                    style={styles.deleteButton}
                    onClick={() => setImage("")}
                    disabled={saving || uploading}
                  >
                    Remove Image
                  </button>

                </div>

              )}

              <div style={styles.tabs}>

                <button
                  type="submit"
                  style={styles.greenButton}
                  disabled={saving || uploading}
                >

                  {editingId ? "Update Food" : "Add Food"}

                </button>

                {editingId && (

                  <button
                    type="button"
                    onClick={resetForm}
                    style={styles.button}
                    disabled={saving || uploading}
                  >
                    Cancel
                  </button>

                )}

              </div>

            </form>

          </div>

          <h2>Menu Items ({foods.length})</h2>

          <div style={styles.foodGrid}>

            {foods.map((food) => ( // 🔴 Display database food records

              <div key={food.id} style={styles.foodCard}>

                <div style={styles.imageContainer}>

                  <span style={{ fontSize: "45px" }}>🍽️</span>

                  {food.image && (

                    <img
                      key={food.image}
                      src={getImageUrl(food.image)}
                      alt={food.name}
                      style={styles.foodImage}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                  )}

                </div>

                <div style={styles.foodContent}>

                  <h3>{food.name}</h3>

                  <p>{food.description}</p>

                  <h3 style={{ color: "#198754" }}>

                    ${Number(food.price).toFixed(2)}

                  </h3>

                  <div style={styles.tabs}>

                    <button
                      style={styles.button}
                      onClick={() => handleEdit(food)}
                      disabled={saving || uploading}
                    >
                      Edit
                    </button>

                    <button
                      style={styles.deleteButton}
                      onClick={() => handleDelete(food.id)}
                      disabled={saving || uploading}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      )}

    </div>

  );

}

// ==========================================
// CSS STYLES
// ==========================================

const styles = {

  page: {
    padding: "25px", // Page spacing
    background: "#f4f6f8", // Background color
    minHeight: "100vh" // Full page height
  },

  heading: {
    color: "#1f5068" // Heading color
  },

  statsGrid: {
    display: "grid", // Grid layout
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", // Responsive columns
    gap: "15px", // Card spacing
    marginBottom: "25px" // Bottom spacing
  },

  statCard: {
    background: "white", // Card background
    padding: "18px", // Inner spacing
    borderRadius: "10px", // Rounded corners
    borderTop: "4px solid #1f5068", // Top border
    boxShadow: "0 3px 10px #00000012" // Shadow
  },

  tabs: {
    display: "flex", // Horizontal layout
    flexWrap: "wrap", // Responsive wrapping
    gap: "10px", // Button spacing
    marginBottom: "15px" // Bottom spacing
  },

  button: {
    background: "#1f5068", // Blue background
    color: "white", // White text
    padding: "12px 16px", // Button spacing
    border: "none", // Remove border
    borderRadius: "7px", // Rounded corners
    cursor: "pointer" // Hand cursor
  },

  greenButton: {
    background: "#198754", // Green background
    color: "white", // White text
    padding: "12px 16px", // Button spacing
    border: "none", // Remove border
    borderRadius: "7px", // Rounded corners
    cursor: "pointer" // Hand cursor
  },

  deleteButton: {
    background: "#dc3545", // Red background
    color: "white", // White text
    padding: "12px 16px", // Button spacing
    border: "none", // Remove border
    borderRadius: "7px", // Rounded corners
    cursor: "pointer" // Hand cursor
  },

  header: {
    display: "flex", // Horizontal layout
    justifyContent: "space-between", // Separate elements
    alignItems: "center", // Vertical alignment
    flexWrap: "wrap", // Responsive wrapping
    gap: "10px" // Element spacing
  },

  card: {
    background: "white", // White background
    padding: "20px", // Inner spacing
    borderRadius: "12px", // Rounded corners
    boxShadow: "0 3px 10px #00000012", // Card shadow
    marginBottom: "20px", // Bottom spacing
    minWidth: 0, // Allow shrinking
    overflowWrap: "anywhere" // Wrap long text
  },

  ordersGrid: {
    display: "grid", // Order grid
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
    gap: "20px", // Card spacing
    alignItems: "start" // Align cards
  },

  badge: {
    color: "white", // Badge text color
    padding: "8px 14px", // Badge spacing
    borderRadius: "20px", // Rounded badge
    fontSize: "13px" // Text size
  },

  infoBox: {
    background: "#f4f6f8", // Light background
    padding: "12px", // Inner spacing
    borderRadius: "8px" // Rounded corners
  },

  itemRow: {
    display: "flex", // Horizontal arrangement
    justifyContent: "space-between", // Separate food and price
    padding: "12px 0", // Vertical spacing
    borderBottom: "1px solid #eee" // Divider
  },

  total: {
    color: "#198754", // Green price
    textAlign: "right" // Align right
  },

  message: {
    padding: "15px", // Inner spacing
    borderRadius: "8px", // Rounded corners
    marginBottom: "20px" // Bottom spacing
  },

  form: {
    display: "flex", // Flexbox
    flexDirection: "column", // Vertical arrangement
    gap: "12px", // Input spacing
    maxWidth: "650px" // Maximum form width
  },

  input: {
    padding: "12px", // Input spacing
    border: "1px solid #ccc", // Gray border
    borderRadius: "7px", // Rounded corners
    fontSize: "15px" // Text size
  },

  previewImage: {
    display: "block", // Block image
    width: "220px", // Preview width
    maxWidth: "100%", // Responsive width
    height: "150px", // Preview height
    objectFit: "cover", // Cover image area
    borderRadius: "8px", // Rounded corners
    marginBottom: "12px" // Bottom spacing
  },

  foodGrid: {
    display: "grid", // Food grid
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px" // Food spacing
  },

  foodCard: {
    background: "white", // White background
    borderRadius: "12px", // Rounded corners
    overflow: "hidden", // Hide overflow
    boxShadow: "0 3px 10px #00000012" // Shadow
  },

  imageContainer: {
    height: "170px", // Image height
    position: "relative", // Parent positioning
    background: "#e8edf0", // Placeholder background
    display: "flex", // Flexbox
    alignItems: "center", // Vertical centering
    justifyContent: "center" // Horizontal centering
  },

  foodImage: {
    position: "absolute", // Cover placeholder
    top: 0, // Top position
    left: 0, // Left position
    width: "100%", // Full width
    height: "100%", // Full height
    objectFit: "cover" // Preserve proportions
  },

  foodContent: {
    padding: "15px" // Inner spacing
  }

};

export default AdminDashboard; // 🔴 Export component