import { useState } from "react"; // 🔴 Import useState Hook to store form information
import { Link, useNavigate } from "react-router-dom"; // 🔴 Import React Router navigation tools

function Login() { // Create Login component

  const navigate = useNavigate(); // Navigate between pages programmatically

  const [email, setEmail] = useState(""); // 🔴 Store email entered by user
  const [password, setPassword] = useState(""); // Store password entered by user
  const [error, setError] = useState(""); // Store error messages
  const [loading, setLoading] = useState(false); // Store login request status

  // ==========================================
  // LOGIN FUNCTION
  // ==========================================

  async function handleLogin(e) { // 🔴 Create asynchronous login function

    e.preventDefault(); // 🔴 Prevent default form submission and page reload

    if (loading) return; // Prevent repeated login requests

    setError(""); // Clear previous error messages

    if (!email.trim() || !password) { // 🔴 Validate required input fields

      setError("Email and password are required"); // Display validation message

      return; // Stop execution

    }

    setLoading(true); // Start login request

    try { // 🔴 Handle possible request errors

      const response = await fetch( // 🔴 Send HTTP request to Express backend

        "https://delicious-bites-phase2-production.up.railway.app/api/login", // 🔴 Login API endpoint

        {

          method: "POST", // 🔴 Send login credentials using POST

          headers: { // Define request headers

            "Content-Type": "application/json" // Specify JSON request format

          },

          body: JSON.stringify({ // 🔴 Convert JavaScript object into JSON

            email: email.trim(), // Send customer email without extra spaces

            password: password // Send entered password

          })

        }

      );

      const data = await response.json(); // 🔴 Convert JSON response into JavaScript data

      if (!response.ok) { // Check whether login failed

        throw new Error(data.message || "Login failed"); // Generate error message

      }

      localStorage.setItem("token", data.token); // 🔴 Save JWT token for authenticated requests

      localStorage.setItem("user", JSON.stringify(data.user)); // 🔴 Save user information as JSON text

      if (data.user.role === "admin") { // 🔴 Check whether authenticated user is an administrator

        navigate("/admin", { replace: true }); // Redirect administrator to Admin Dashboard

      } else { // Handle regular customer login

        navigate("/dashboard", { replace: true }); // Redirect customer to Customer Dashboard

      }

    } catch (error) { // Handle login errors

      setError(error.message); // Display error message

    } finally { // Execute whether login succeeds or fails

      setLoading(false); // Stop loading

    }

  }

  // ==========================================
  // LOGIN INTERFACE
  // ==========================================

  return ( // Return JSX interface

    <div style={styles.page}> {/* Main login page container */}

      <div style={styles.card}> {/* Login form card */}

        <h1 style={styles.heading}>Welcome Back</h1> {/* Display login title */}

        <p style={styles.subtitle}>Login to your Delicious Bites account</p> {/* Display subtitle */}

        {error && ( // 🔴 Conditional rendering when an error exists

          <div style={styles.error} role="alert"> {/* Error message container */}

            {error} {/* Display error received from backend */}

          </div>

        )}

        <form onSubmit={handleLogin} style={styles.form}> {/* 🔴 Execute handleLogin when form is submitted */}

          <label htmlFor="email" style={styles.label}>Email Address</label> {/* Email label */}

          <input
            id="email" // Connect input to label
            type="email" // Validate email format
            value={email} // 🔴 Connect input value to React state
            onChange={(e) => setEmail(e.target.value)} // 🔴 Update email state when typing
            placeholder="Enter your email" // Display input hint
            style={styles.input} // Apply input styling
            autoComplete="email" // Enable browser email autocomplete
            required // Make email mandatory
          />

          <label htmlFor="password" style={styles.label}>Password</label> {/* Password label */}

          <input
            id="password" // Connect input to label
            type="password" // Hide password characters
            value={password} // 🔴 Connect password input to state
            onChange={(e) => setPassword(e.target.value)} // 🔴 Update password state when typing
            placeholder="Enter your password" // Display input hint
            style={styles.input} // Apply input styling
            autoComplete="current-password" // Allow browser password manager
            required // Make password mandatory
          />

          <button
            type="submit" // 🔴 Submit login form
            style={styles.button} // Apply button styling
            disabled={loading} // Disable button while request is processing
          >

            {loading ? "Logging in..." : "Login"} {/* Conditional button text */}

          </button>

        </form>

        <p style={styles.signupText}> {/* Registration section */}

          Don't have an account?{" "}

          <Link to="/signup" style={styles.link}> {/* 🔴 Navigate to signup without reloading page */}

            Sign Up

          </Link>

        </p>

      </div>

    </div>

  );

}

// ==========================================
// CSS STYLING
// ==========================================

const styles = { // Store inline CSS styles

  page: {

    display: "flex", // Use Flexbox layout
    justifyContent: "center", // Center card horizontally
    alignItems: "center", // Center card vertically
    minHeight: "85vh", // Set minimum page height
    background: "#f4f6f8", // Light gray background
    padding: "20px" // Add page spacing

  },

  card: {

    background: "white", // White card background
    padding: "35px", // Inner card spacing
    borderRadius: "15px", // Rounded corners
    boxShadow: "0 4px 15px #00000015", // Add card shadow
    width: "100%", // Use available width
    maxWidth: "400px", // Limit card width
    boxSizing: "border-box" // Include padding in width

  },

  heading: {

    textAlign: "center", // Center heading
    color: "#1f5068", // Dark blue text
    marginBottom: "10px" // Bottom spacing

  },

  subtitle: {

    textAlign: "center", // Center subtitle
    color: "#777", // Gray text
    marginBottom: "25px" // Bottom spacing

  },

  form: {

    display: "flex", // Use Flexbox
    flexDirection: "column", // Arrange inputs vertically
    gap: "12px" // Space between elements

  },

  label: {

    fontWeight: "bold", // Bold label text
    color: "#333" // Dark text color

  },

  input: {

    width: "100%", // Full-width input
    padding: "12px", // Inner input spacing
    border: "1px solid #ccc", // Gray input border
    borderRadius: "7px", // Rounded corners
    fontSize: "15px", // Input font size
    boxSizing: "border-box" // Include padding in width

  },

  button: {

    background: "#1f5068", // Dark blue background
    color: "white", // White text
    padding: "14px", // Button spacing
    border: "none", // Remove default border
    borderRadius: "7px", // Round button corners
    fontSize: "16px", // Button text size
    fontWeight: "bold", // Bold button text
    cursor: "pointer", // Display hand cursor
    marginTop: "12px" // Upper spacing

  },

  error: {

    background: "#f8d7da", // Light red background
    color: "#842029", // Dark red text
    padding: "12px", // Inner spacing
    borderRadius: "7px", // Rounded corners
    marginBottom: "15px", // Bottom spacing
    textAlign: "center" // Center error message

  },

  signupText: {

    textAlign: "center", // Center registration text
    marginTop: "20px", // Upper spacing
    color: "#555" // Gray text

  },

  link: {

    color: "#1f5068", // Dark blue link
    textDecoration: "none", // Remove underline
    fontWeight: "bold" // Bold link text

  }

};

export default Login; // 🔴 Export Login component for App.js