import { Link, useNavigate, useLocation } from "react-router-dom"; // 🔴 Import React Router navigation tools
import { useCart } from "../context/CartContext"; // 🔴 Import shared shopping cart context

function Navbar() { // Create Navbar component

  const navigate = useNavigate(); // Navigate programmatically between pages

  useLocation(); // Re-render navigation when the current route changes

  const { cart, clearCart } = useCart(); // 🔴 Access shared cart data and clear function

  const token = localStorage.getItem("token"); // 🔴 Retrieve authentication token

  let user = null; // Create variable to store current user

  try { // Handle invalid stored user information

    user = JSON.parse(localStorage.getItem("user")); // 🔴 Convert stored JSON string into JavaScript object

  } catch (error) { // Handle JSON conversion error

    user = null; // Treat invalid user information as logged out

  }

  const isLoggedIn = Boolean(token && user); // 🔴 Check whether user is logged in

  const isAdmin = isLoggedIn && user.role === "admin"; // 🔴 Check if logged-in user is an administrator

  const cartCount = cart.reduce( // 🔴 Use reduce to calculate total cart quantity

    (sum, item) => sum + Number(item.quantity), // Add quantity of each item

    0 // Start counting from zero

  );

  // ==========================================
  // LOGOUT FUNCTION
  // ==========================================

  function handleLogout() { // 🔴 Function to log out user

    localStorage.removeItem("token"); // 🔴 Remove authentication token

    localStorage.removeItem("user"); // Remove stored user information

    clearCart(); // Clear current shopping cart

    navigate("/"); // Redirect user to Home page

  }

  // ==========================================
  // NAVIGATION INTERFACE
  // ==========================================

  return ( // Return JSX interface

    <nav style={styles.nav}> {/* Main navigation container */}

      <Link to="/" style={styles.logo}> {/* 🔴 Navigate without reloading the page */}

        <h2 className="title tap">Delicious Bites 🍔</h2> {/* Website logo */}

      </Link>

      <div style={styles.links}> {/* Navigation links container */}

        {/* PUBLIC LINKS */}

        <Link className="nav-item" to="/">Home</Link> {/* Navigate to Home */}

        <Link className="nav-item" to="/menu">Menu</Link> {/* Navigate to Menu */}

        {!isAdmin && ( // 🔴 Conditional rendering: hide customer cart from admin

          <Link className="nav-item" to="/cart">

            🛒 Cart ({cartCount}) {/* Display shopping cart quantity */}

          </Link>

        )}

        {/* GUEST NAVIGATION */}

        {!isLoggedIn && ( // 🔴 Display login and signup only when user is logged out

          <>

            <Link className="nav-item" to="/signup">Sign Up</Link> {/* Navigate to Signup */}

            <Link className="nav-item" to="/login">Login</Link> {/* Navigate to Login */}

          </>

        )}

        {/* CUSTOMER NAVIGATION */}

        {isLoggedIn && user.role === "user" && ( // 🔴 Display customer dashboard based on user role

          <Link className="nav-item" to="/dashboard">

            My Orders

          </Link>

        )}

        {/* ADMIN NAVIGATION */}

        {isAdmin && ( // 🔴 Display admin dashboard link only to administrators

          <Link className="nav-item" to="/admin">

            Admin Dashboard

          </Link>

        )}

        {/* LOGGED-IN USER NAVIGATION */}

        {isLoggedIn && ( // Display user information only when logged in

          <>

            <span style={styles.username}>

              Hi, {user.name} {/* Display logged-in user's name */}

            </span>

            <button style={styles.logoutButton} onClick={handleLogout}> {/* 🔴 Execute logout function when clicked */}

              Logout

            </button>

          </>

        )}

      </div>

    </nav>

  );

}

// ==========================================
// NAVBAR CSS STYLES
// ==========================================

const styles = { // Store inline CSS styles

  nav: {

    display: "flex", // Display logo and links horizontally

    justifyContent: "space-between", // Separate logo and links

    alignItems: "center", // Vertically center elements

    padding: "15px 25px", // Inner navigation spacing

    background: "#1f5068", // Dark blue background

    flexWrap: "wrap", // Allow wrapping on smaller screens

    gap: "15px" // Space between navigation elements

  },

  logo: {

    color: "white", // White logo text

    textDecoration: "none" // Remove link underline

  },

  links: {

    display: "flex", // Arrange links using Flexbox

    flexWrap: "wrap", // Wrap links on smaller screens

    alignItems: "center", // Vertically align links

    gap: "15px" // Space between links

  },

  username: {

    color: "white", // White username text

    fontWeight: "bold" // Bold username

  },

  logoutButton: {

    background: "#dc3545", // Red background

    color: "white", // White text

    padding: "8px 14px", // Button spacing

    border: "none", // Remove border

    borderRadius: "6px", // Rounded corners

    cursor: "pointer", // Display hand cursor

    fontWeight: "bold" // Bold text

  }

};

export default Navbar; // 🔴 Export Navbar for use in App.js