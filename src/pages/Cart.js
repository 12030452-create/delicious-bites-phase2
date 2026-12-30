import { Link } from "react-router-dom"; // 🔴 Import Link for navigation
import { useCart } from "../context/CartContext"; // 🔴 Import shopping cart context

function Cart() { // Create Cart component

  const {
    cart, // Retrieve shopping cart items
    addToCart, // Retrieve function to increase quantity
    decreaseQuantity, // Retrieve function to decrease quantity
    removeFromCart, // Retrieve function to remove food
    clearCart, // Retrieve function to empty cart
    total // Retrieve calculated total
  } = useCart(); // 🔴 Access shared data using Context API

  const token = localStorage.getItem("token"); // 🔴 Retrieve authentication token

  // ==========================================
  // SHOPPING CART INTERFACE
  // ==========================================

  return ( // Return JSX interface

    <div style={styles.page}> {/* Main page container */}

      <div style={styles.container}> {/* Center cart content */}

        <h1 style={styles.heading}>Shopping Cart 🛒</h1> {/* Display page title */}

        {cart.length === 0 ? ( // 🔴 Conditional rendering based on cart length

          <div style={styles.empty}> {/* Empty cart container */}

            <h1>🛒</h1> {/* Shopping cart icon */}

            <h2>Your Cart Is Empty</h2> {/* Empty cart title */}

            <p>Add your favorite meals from our menu.</p>

            <Link to="/menu" style={styles.button}> {/* Navigate to menu */}

              Browse Menu

            </Link>

          </div>

        ) : ( // Display shopping cart if items exist

          <div style={styles.card}> {/* Shopping cart card */}

            {cart.map((item) => ( // 🔴 Loop through shopping cart items

              <div key={item.id} style={styles.item}> {/* 🔴 Unique React key */}

                <div style={styles.itemInfo}> {/* Food information */}

                  <h3 style={styles.foodName}>

                    {item.name} {/* Display food name */}

                  </h3>

                  <p style={styles.price}>

                    ${Number(item.price).toFixed(2)} each {/* Display unit price */}

                  </p>

                </div>

                <div style={styles.quantityRow}> {/* Quantity controls */}

                  <button
                    style={styles.quantityButton} // Apply button styling
                    onClick={() => decreaseQuantity(item.id)} // 🔴 Decrease selected food quantity
                  >
                    −
                  </button>

                  <strong>{item.quantity}</strong> {/* Display current quantity */}

                  <button
                    style={styles.quantityButton} // Apply button styling
                    onClick={() => addToCart(item)} // 🔴 Increase selected food quantity
                    disabled={item.quantity >= 100} // Prevent exceeding maximum quantity
                  >
                    +
                  </button>

                </div>

                <strong style={styles.subtotal}>

                  ${(Number(item.price) * item.quantity).toFixed(2)} {/* 🔴 Calculate item subtotal */}

                </strong>

                <button
                  style={styles.removeButton} // Apply remove button styling
                  onClick={() => removeFromCart(item.id)} // 🔴 Remove selected food from cart
                >

                  Remove

                </button>

              </div>

            ))}

            <div style={styles.totalRow}> {/* Total price section */}

              <h2>Total</h2>

              <h2 style={styles.total}>

                ${Number(total).toFixed(2)} {/* 🔴 Display total calculated in CartContext */}

              </h2>

            </div>

            <div style={styles.actions}> {/* Cart action buttons */}

              <Link to="/menu" style={styles.button}> {/* Navigate back to Menu */}

                Continue Shopping

              </Link>

              <button
                style={styles.clearButton} // Apply clear button styling
                onClick={clearCart} // 🔴 Remove all cart items
              >

                Clear Cart

              </button>

              <Link
                to={token ? "/checkout" : "/login"} // 🔴 Redirect guests to Login before checkout
                style={styles.checkoutButton} // Apply checkout styling
              >

                {token ? "Proceed to Checkout →" : "Login to Checkout"} {/* Conditional button text */}

              </Link>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

// ==========================================
// CSS STYLING
// ==========================================

const styles = {

  page: {
    background: "#f4f6f8", // Light gray background
    minHeight: "90vh", // Minimum page height
    padding: "30px 20px" // Page spacing
  },

  container: {
    maxWidth: "1000px", // Maximum cart width
    margin: "auto" // Center cart
  },

  heading: {
    color: "#1f5068", // Dark blue heading
    textAlign: "center", // Center heading
    marginBottom: "30px" // Bottom spacing
  },

  card: {
    background: "white", // White background
    padding: "25px", // Inner spacing
    borderRadius: "12px", // Rounded corners
    boxShadow: "0 3px 12px #00000015" // Card shadow
  },

  item: {
    display: "flex", // Arrange elements horizontally
    justifyContent: "space-between", // Separate elements
    alignItems: "center", // Vertically center elements
    flexWrap: "wrap", // Support smaller screens
    padding: "20px 0", // Vertical spacing
    gap: "15px", // Space between elements
    borderBottom: "1px solid #ddd" // Item divider
  },

  itemInfo: {
    flex: "1 1 180px" // Responsive food information width
  },

  foodName: {
    color: "#1f5068", // Food name color
    margin: "0 0 8px" // Bottom spacing
  },

  price: {
    color: "#777", // Gray price text
    margin: 0 // Remove default margin
  },

  quantityRow: {
    display: "flex", // Horizontal quantity controls
    alignItems: "center", // Center vertically
    gap: "15px" // Space between controls
  },

  quantityButton: {
    background: "#1f5068", // Blue background
    color: "white", // White text
    border: "none", // Remove border
    borderRadius: "6px", // Rounded corners
    padding: "8px 14px", // Button spacing
    fontSize: "18px", // Text size
    cursor: "pointer" // Hand cursor
  },

  subtotal: {
    color: "#198754", // Green subtotal
    fontSize: "18px", // Text size
    minWidth: "80px" // Minimum width
  },

  removeButton: {
    background: "#dc3545", // Red background
    color: "white", // White text
    border: "none", // Remove border
    padding: "10px 15px", // Button spacing
    borderRadius: "6px", // Rounded corners
    cursor: "pointer" // Hand cursor
  },

  totalRow: {
    display: "flex", // Horizontal layout
    justifyContent: "space-between", // Separate label and total
    alignItems: "center", // Vertical alignment
    marginTop: "20px" // Upper spacing
  },

  total: {
    color: "#198754", // Green total
    fontSize: "28px" // Total text size
  },

  actions: {
    display: "flex", // Arrange buttons horizontally
    justifyContent: "space-between", // Separate buttons
    alignItems: "center", // Vertical alignment
    flexWrap: "wrap", // Responsive layout
    gap: "15px", // Button spacing
    marginTop: "20px" // Upper spacing
  },

  button: {
    display: "inline-block", // Display link as button
    background: "#1f5068", // Dark blue background
    color: "white", // White text
    textDecoration: "none", // Remove underline
    padding: "13px 20px", // Button spacing
    borderRadius: "7px" // Rounded corners
  },

  clearButton: {
    background: "#dc3545", // Red background
    color: "white", // White text
    padding: "13px 20px", // Button spacing
    border: "none", // Remove border
    borderRadius: "7px", // Rounded corners
    cursor: "pointer", // Hand cursor
    fontSize: "16px" // Text size
  },

  checkoutButton: {
    background: "#198754", // Green background
    color: "white", // White text
    textDecoration: "none", // Remove underline
    padding: "14px 22px", // Button spacing
    borderRadius: "7px", // Rounded corners
    fontWeight: "bold" // Bold text
  },

  empty: {
    background: "white", // White background
    padding: "50px", // Inner spacing
    textAlign: "center", // Center content
    borderRadius: "12px", // Rounded corners
    boxShadow: "0 3px 12px #00000012" // Card shadow
  }

};

export default Cart; // 🔴 Export Cart component for App.js