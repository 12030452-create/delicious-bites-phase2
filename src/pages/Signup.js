import { useState } from "react"; // 🔴 Import useState Hook
import { Link, useNavigate } from "react-router-dom"; // 🔴 Import React Router navigation tools

function Signup() { // Create Signup component

  const navigate = useNavigate(); // Navigate between pages

  const [name, setName] = useState(""); // 🔴 Store customer's name
  const [email, setEmail] = useState(""); // Store customer's email
  const [password, setPassword] = useState(""); // Store customer's password
  const [confirmPassword, setConfirmPassword] = useState(""); // Store repeated password

  const [error, setError] = useState(""); // Store error messages
  const [loading, setLoading] = useState(false); // Store request status

  // ==========================================
  // SIGNUP FUNCTION
  // ==========================================

  async function handleSignup(e) { // 🔴 Create asynchronous registration function

    e.preventDefault(); // 🔴 Prevent default form submission and page reload

    if (loading) return; // Prevent repeated registration requests

    setError(""); // Clear previous error messages

    if (!name.trim() || !email.trim() || !password || !confirmPassword) { // 🔴 Validate required fields

      setError("All fields are required"); // Display validation error

      return; // Stop execution

    }

    if (password.length < 8) { // 🔴 Validate minimum password length

      setError("Password must contain at least 8 characters"); // Display password error

      return; // Stop execution

    }

    if (password !== confirmPassword) { // Check whether passwords match

      setError("Passwords do not match"); // Display confirmation error

      return; // Stop execution

    }

    setLoading(true); // Start registration request

    try { // 🔴 Handle possible request errors

      const response = await fetch( // 🔴 Send HTTP request to Express backend

        "https://delicious-bites-phase2-production.up.railway.app/api/signup", // 🔴 Registration API endpoint

        {

          method: "POST", // 🔴 POST creates a new customer account

          headers: { // Define request headers

            "Content-Type": "application/json" // Specify JSON request format

          },

          body: JSON.stringify({ // 🔴 Convert JavaScript object into JSON

            name: name.trim(), // Remove unnecessary spaces from name

            email: email.trim().toLowerCase(), // Convert email to lowercase

            password: password // Send password for backend hashing

          })

        }

      );

      const data = await response.json(); // 🔴 Convert JSON response into JavaScript data

      if (!response.ok) { // Check whether registration failed

        throw new Error(data.message || "Registration failed"); // Generate error message

      }

      window.alert("Account created successfully! Please login."); // Display success message

      navigate("/login", { replace: true }); // 🔴 Redirect customer to Login page

    } catch (error) { // Handle registration errors

      setError(error.message); // Display error returned by backend

    } finally { // Execute after success or failure

      setLoading(false); // Stop loading

    }

  }

  // ==========================================
  // SIGNUP INTERFACE
  // ==========================================

  return ( // Return JSX interface

    <div style={styles.page}> {/* Main signup page container */}

      <div style={styles.card}> {/* Registration form card */}

        <h1 style={styles.heading}>Create Account</h1> {/* Display page title */}

        <p style={styles.subtitle}>Join Delicious Bites</p> {/* Display subtitle */}

        {error && ( // 🔴 Conditional rendering of error messages

          <div style={styles.error} role="alert">

            {error} {/* Display error message */}

          </div>

        )}

        <form onSubmit={handleSignup} style={styles.form}> {/* 🔴 Call registration function when submitted */}

          <label htmlFor="name" style={styles.label}>Full Name</label> {/* Name label */}

          <input
            id="name" // Connect input to label
            type="text" // Accept text input
            value={name} // 🔴 Connect input to React state
            onChange={(e) => setName(e.target.value)} // 🔴 Update name state when typing
            placeholder="Enter your full name" // Display input hint
            style={styles.input} // Apply input styling
            autoComplete="name" // Enable name autocomplete
            maxLength={100} // Limit name length
            required // Make name mandatory
          />

          <label htmlFor="email" style={styles.label}>Email Address</label> {/* Email label */}

          <input
            id="email" // Connect input to label
            type="email" // Validate email format
            value={email} // Connect email input to state
            onChange={(e) => setEmail(e.target.value)} // Update email state
            placeholder="Enter your email" // Display input hint
            style={styles.input} // Apply input styling
            autoComplete="email" // Enable email autocomplete
            required // Make email mandatory
          />

          <label htmlFor="password" style={styles.label}>Password</label> {/* Password label */}

          <input
            id="password" // Connect input to label
            type="password" // Hide password characters
            value={password} // Connect password input to state
            onChange={(e) => setPassword(e.target.value)} // Update password state
            placeholder="Minimum 8 characters" // Display password requirement
            style={styles.input} // Apply input styling
            autoComplete="new-password" // Allow browser password generation
            minLength={8} // Require at least eight characters
            required // Make password mandatory
          />

          <label htmlFor="confirmPassword" style={styles.label}>Confirm Password</label> {/* Confirmation label */}

          <input
            id="confirmPassword" // Connect input to label
            type="password" // Hide repeated password
            value={confirmPassword} // Connect confirmation input to state
            onChange={(e) => setConfirmPassword(e.target.value)} // Update confirmation state
            placeholder="Re-enter your password" // Display input hint
            style={styles.input} // Apply input styling
            autoComplete="new-password" // Support password managers
            required // Make confirmation mandatory
          />

          <button
            type="submit" // 🔴 Submit registration form
            style={styles.button} // Apply button styling
            disabled={loading} // Disable button during registration
          >

            {loading ? "Creating Account..." : "Sign Up"} {/* Conditional button text */}

          </button>

        </form>

        <p style={styles.loginText}> {/* Login navigation section */}

          Already have an account?{" "}

          <Link to="/login" style={styles.link}> {/* 🔴 Navigate without reloading page */}

            Login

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
    minHeight: "85vh", // Minimum page height
    background: "#f4f6f8", // Light gray background
    padding: "20px" // Page spacing

  },

  card: {

    background: "white", // White card background
    padding: "35px", // Inner card spacing
    borderRadius: "15px", // Rounded corners
    boxShadow: "0 4px 15px #00000015", // Card shadow
    width: "100%", // Use available width
    maxWidth: "400px", // Limit card width
    boxSizing: "border-box" // Include padding in width

  },

  heading: {

    textAlign: "center", // Center title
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
    gap: "12px" // Space between fields

  },

  label: {

    fontWeight: "bold", // Bold labels
    color: "#333" // Dark label text

  },

  input: {

    width: "100%", // Full-width input
    padding: "12px", // Input spacing
    border: "1px solid #ccc", // Gray border
    borderRadius: "7px", // Rounded corners
    fontSize: "15px", // Input text size
    boxSizing: "border-box" // Include padding in width

  },

  button: {

    background: "#1f5068", // Dark blue background
    color: "white", // White text
    padding: "14px", // Button spacing
    border: "none", // Remove default border
    borderRadius: "7px", // Rounded corners
    fontSize: "16px", // Button text size
    fontWeight: "bold", // Bold text
    cursor: "pointer", // Hand cursor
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

  loginText: {

    textAlign: "center", // Center login text
    marginTop: "20px", // Upper spacing
    color: "#555" // Gray text

  },

  link: {

    color: "#1f5068", // Dark blue link
    textDecoration: "none", // Remove underline
    fontWeight: "bold" // Bold link text

  }

};

export default Signup; // 🔴 Export Signup component for App.js