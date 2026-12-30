import { useState } from "react"; // 🔴 Import useState Hook
import { Link, useNavigate } from "react-router-dom"; // Import navigation tools
import { useCart } from "../context/CartContext"; // 🔴 Import shared shopping cart context

function Checkout() { // Create Checkout component

  const navigate = useNavigate(); // Navigate between pages

  const { cart, total, clearCart } = useCart(); // 🔴 Retrieve shared cart data and functions

  const [phone, setPhone] = useState(""); // Store customer phone number
  const [address, setAddress] = useState(""); // Store delivery address
  const [notes, setNotes] = useState(""); // Store delivery notes

  const [loading, setLoading] = useState(false); // Store order submission status
  const [error, setError] = useState(""); // Store error messages

  // ==========================================
  // PLACE CUSTOMER ORDER
  // ==========================================

  async function handleSubmit(e) { // 🔴 Function to submit customer order

    e.preventDefault(); // 🔴 Prevent default form page reload

    if (loading) return; // Prevent repeated order submission

    setError(""); // Clear previous error

    const token = localStorage.getItem("token"); // 🔴 Retrieve login JWT token

    if (!token) { // Check whether customer is logged in

      navigate("/login"); // Redirect customer to login page

      return; // Stop execution

    }

    if (cart.length === 0) { // Check if shopping cart is empty

      setError("Your shopping cart is empty"); // Display error

      return; // Stop order submission

    }

    if (!phone.trim() || !address.trim()) { // 🔴 Validate required form fields

      setError("Phone number and address are required"); // Display validation error

      return; // Stop order submission

    }

    setLoading(true); // Start submitting order

    try { // 🔴 Handle possible request errors

      const response = await fetch( // 🔴 Send HTTP request to backend

        "https://delicious-bites-phase2-production.up.railway.app/api/orders", // 🔴 Order creation API

        {

          method: "POST", // 🔴 POST creates a new order

          headers: { // Define request headers

            "Content-Type": "application/json", // 🔴 Specify JSON request format

            Authorization: `Bearer ${token}` // 🔴 Authenticate customer using JWT

          },

          body: JSON.stringify({ // 🔴 Convert JavaScript object into JSON

            phone: phone.trim(), // Send customer phone number

            address: address.trim(), // Send delivery address

            notes: notes.trim(), // Send optional delivery notes

            items: cart.map((item) => ({ // 🔴 Convert cart into order items

              food_id: Number(item.id), // Send food ID

              quantity: Number(item.quantity) // Send selected quantity

            }))

          })

        }

      );

      const data = await response.json(); // 🔴 Convert backend response into JavaScript data

      if (response.status === 401) { // Check if authentication failed

        localStorage.removeItem("token"); // Remove invalid token

        localStorage.removeItem("user"); // Remove stored user information

        navigate("/login"); // Redirect to Login

        return; // Stop execution

      }

      if (!response.ok) { // Check whether order creation failed

        throw new Error(data.message || "Unable to place order"); // Generate error

      }

      clearCart(); // 🔴 Clear shopping cart after successful order

      navigate("/dashboard"); // Redirect to customer dashboard

    } catch (error) { // Handle request failure

      setError(error.message); // Display error message

    } finally { // Execute after success or failure

      setLoading(false); // Stop submitting order

    }

  }

  // ==========================================
  // CHECKOUT INTERFACE
  // ==========================================

  return ( // Return JSX interface

    <div style={styles.page}> {/* Main page container */}

      <h1 style={styles.heading}>Checkout</h1> {/* Display page title */}

      {error && ( // 🔴 Conditional rendering for errors

        <div style={styles.error}>

          {error} {/* Display error message */}

        </div>

      )}

      {cart.length === 0 ? ( // 🔴 Check whether cart is empty

        <div style={styles.emptyCard}> {/* Empty cart section */}

          <h1>🛒</h1> {/* Display cart icon */}

          <h2>Your Cart Is Empty</h2> {/* Display empty cart title */}

          <p>Add your favorite food before checking out.</p>

          <Link to="/menu" style={styles.linkButton}> {/* Navigate to menu */}

            Browse Menu

          </Link>

        </div>

      ) : ( // Display checkout if cart contains food

        <div style={styles.layout}> {/* Checkout layout */}

          <div style={styles.card}> {/* Delivery details card */}

            <h2>Delivery Information</h2> {/* Section title */}

            <form onSubmit={handleSubmit} style={styles.form}> {/* 🔴 Call function when form is submitted */}

              <label>Phone Number</label> {/* Phone number label */}

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                style={styles.input}
                maxLength={30}
                required
              />

              {/* 🔴 Controlled input: value and onChange connect input with React state */}

              <label>Delivery Address</label> {/* Address label */}

              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your delivery address"
                style={styles.input}
                maxLength={255}
                required
              />

              <label>Delivery Notes (Optional)</label> {/* Notes label */}

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Building, floor or special instructions"
                style={styles.input}
                maxLength={1000}
                rows={4}
              />

              <label>Payment Method</label> {/* Payment method label */}

              <div style={styles.payment}>

                💵 Cash on Delivery

              </div>

              <button
                type="submit"
                style={{
                  ...styles.button,
                  opacity: loading ? 0.6 : 1
                }}
                disabled={loading}
              >

                {loading ? "Placing Order..." : "Place Order"} {/* Change button text during submission */}

              </button>

              <Link to="/cart" style={styles.backLink}> {/* Return to shopping cart */}

                ← Back to Cart

              </Link>

            </form>

          </div>

          <div style={styles.summary}> {/* Order summary section */}

            <h2>Order Summary</h2> {/* Section title */}

            {cart.map((item) => ( // 🔴 Loop through shared shopping cart

              <div key={item.id} style={styles.itemRow}> {/* Assign unique key */}

                <div>

                  <strong>{item.name}</strong> {/* Display food name */}

                  <p style={{ color: "#777" }}>

                    Quantity: {item.quantity} {/* Display food quantity */}

                  </p>

                </div>

                <strong>

                  ${(Number(item.price) * item.quantity).toFixed(2)} {/* Calculate item subtotal */}

                </strong>

              </div>

            ))}

            <div style={styles.totalRow}> {/* Display order total */}

              <h2>Total</h2>

              <h2 style={{ color: "#198754" }}>

                ${Number(total).toFixed(2)} {/* Display total from CartContext */}

              </h2>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

// ==========================================
// CSS STYLING
// ==========================================

const styles = { // Store component styles inside JavaScript object

  page: {

    padding: "30px", // Inner page spacing

    background: "#f4f6f8", // Light gray background

    minHeight: "100vh" // Minimum full-screen height

  },

  heading: {

    textAlign: "center", // Center title

    color: "#1f5068", // Dark blue text

    marginBottom: "30px" // Bottom spacing

  },

  layout: {

    display: "flex", // Arrange checkout and summary horizontally

    flexWrap: "wrap", // Allow wrapping on smaller screens

    gap: "25px", // Space between cards

    maxWidth: "1100px", // Limit layout width

    margin: "auto", // Center layout

    alignItems: "flex-start" // Align cards at the top

  },

  card: {

    flex: "1 1 450px", // Responsive card width

    minWidth: 0, // Allow card to shrink

    background: "white", // White background

    padding: "25px", // Inner card spacing

    borderRadius: "12px", // Rounded corners

    boxShadow: "0 3px 12px #00000015" // Card shadow

  },

  summary: {

    flex: "1 1 280px", // Responsive summary width

    minWidth: 0, // Allow summary to shrink

    background: "white", // White background

    padding: "25px", // Inner spacing

    borderRadius: "12px", // Rounded corners

    boxShadow: "0 3px 12px #00000015" // Add shadow

  },

  form: {

    display: "flex", // Use Flexbox

    flexDirection: "column", // Display form inputs vertically

    gap: "15px" // Space between inputs

  },

  input: {

    padding: "12px", // Input spacing

    border: "1px solid #ccc", // Gray border

    borderRadius: "7px", // Rounded corners

    fontSize: "15px", // Input text size

    boxSizing: "border-box", // Include padding in dimensions

    width: "100%" // Full-width input

  },

  payment: {

    background: "#f4f6f8", // Light gray background

    borderRadius: "7px", // Rounded corners

    padding: "15px", // Inner spacing

    fontWeight: "bold" // Bold text

  },

  button: {

    background: "#198754", // Green button background

    border: "none", // Remove border

    color: "white", // White text

    padding: "15px", // Inner spacing

    borderRadius: "7px", // Rounded corners

    cursor: "pointer", // Hand cursor

    fontSize: "16px", // Button text size

    fontWeight: "bold" // Bold text

  },

  itemRow: {

    display: "flex", // Horizontal item layout

    justifyContent: "space-between", // Separate name and price

    alignItems: "center", // Vertical alignment

    gap: "10px", // Space between elements

    borderBottom: "1px solid #ddd", // Bottom divider

    padding: "15px 0" // Vertical spacing

  },

  totalRow: {

    display: "flex", // Horizontal total layout

    justifyContent: "space-between", // Separate title and price

    alignItems: "center", // Vertical alignment

    gap: "10px", // Space between elements

    marginTop: "15px" // Upper spacing

  },

  error: {

    background: "#f8d7da", // Light red background

    color: "#842029", // Dark red text

    padding: "15px", // Inner spacing

    borderRadius: "7px", // Rounded corners

    maxWidth: "1100px", // Maximum width

    margin: "15px auto" // Center error message

  },

  emptyCard: {

    background: "white", // White background

    padding: "50px", // Inner spacing

    borderRadius: "12px", // Rounded corners

    textAlign: "center", // Center contents

    maxWidth: "700px", // Limit card width

    margin: "auto" // Center card

  },

  linkButton: {

    display: "inline-block", // Display link as a button

    background: "#1f5068", // Dark blue background

    color: "white", // White text

    textDecoration: "none", // Remove underline

    padding: "12px 20px", // Inner spacing

    borderRadius: "7px" // Rounded corners

  },

  backLink: {

    textAlign: "center", // Center link

    color: "#1f5068", // Dark blue text

    textDecoration: "none" // Remove underline

  }

};

export default Checkout; // 🔴 Export component for use in App.js