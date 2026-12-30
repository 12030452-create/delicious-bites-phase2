import { useState, useEffect } from "react"; // 🔴 Import React Hooks
import { useCart } from "../context/CartContext"; // 🔴 Import shared shopping cart context

const API = "https://delicious-bites-phase2-production.up.railway.app/api"; // 🔴 Backend API address
const SERVER = "https://delicious-bites-phase2-production.up.railway.app"; // Backend server address for images

// ==========================================
// FOOD IMAGE FUNCTION
// ==========================================

function getImageUrl(image) { // Create function to retrieve food image

  if (!image) return ""; // Return empty string if image does not exist

  if (image.startsWith("/uploads/")) { // Check if image contains upload path

    return `${SERVER}${image}`; // Return uploaded image URL

  }

  if (image.startsWith("food-")) { // Check if image was uploaded by admin

    return `${SERVER}/uploads/${encodeURIComponent(image)}`; // Return image from backend uploads folder

  }

  return `${process.env.PUBLIC_URL}/images/${encodeURIComponent(image)}`; // Return original image from public folder

}

// ==========================================
// MENU COMPONENT
// ==========================================

function Menu() { // Create Menu component

  const [foods, setFoods] = useState([]); // 🔴 Store food items retrieved from MySQL

  const [loading, setLoading] = useState(true); // Store loading status

  const [error, setError] = useState(""); // Store error messages

  const [message, setMessage] = useState(""); // Store successful cart message

  const { addToCart } = useCart(); // 🔴 Retrieve addToCart function from CartContext

  // ==========================================
  // RETRIEVE FOOD ITEMS
  // ==========================================

  useEffect(() => { // 🔴 Execute effect when Menu component opens

    async function fetchFoods() { // 🔴 Create asynchronous function to retrieve foods

      try { // Handle possible request errors

        const response = await fetch(`${API}/foods`); // 🔴 Send GET request to Express backend

        if (!response.ok) { // Check whether request failed

          throw new Error("Unable to load menu"); // Generate error message

        }

        const data = await response.json(); // 🔴 Convert JSON response into JavaScript data

        setFoods(data); // 🔴 Update food state and re-render menu

      } catch (error) { // Handle request errors

        setError(error.message); // Store error message

      } finally { // Execute after success or failure

        setLoading(false); // Stop loading

      }

    }

    fetchFoods(); // Call function to retrieve food items

  }, []); // 🔴 Empty dependency array runs the effect on component mount

  // ==========================================
  // ADD FOOD TO SHOPPING CART
  // ==========================================

  function handleAddToCart(food) { // Receive selected food object

    addToCart(food); // 🔴 Add selected food to shared CartContext

    setMessage(`${food.name} added to your cart!`); // Display successful addition message

  }

  // ==========================================
  // MENU INTERFACE
  // ==========================================

  return ( // Return JSX interface

    <div style={styles.page}> {/* Main menu page container */}

      <h1 style={styles.heading}>Our Delicious Menu</h1> {/* Display page title */}

      <p style={styles.subtitle}>Choose your favorite meals and order online!</p> {/* Display subtitle */}

      {loading && <p style={styles.center}>Loading menu...</p>} {/* 🔴 Conditional rendering while loading */}

      {error && ( // Display error if request fails

        <div style={styles.error} role="alert">

          {error} {/* Display stored error message */}

        </div>

      )}

      {message && ( // Display message after adding food

        <div style={styles.success} role="status">

          <span>✓ {message}</span> {/* Display selected food name */}

          <button
            style={styles.closeButton} // Apply close button styling
            onClick={() => setMessage("")} // Clear success message
            aria-label="Close message" // Describe button for accessibility
          >
            ×
          </button>

        </div>

      )}

      {!loading && !error && foods.length === 0 && ( // Check if database contains no foods

        <p style={styles.center}>No food items available.</p>

      )}

      <div style={styles.foodGrid}> {/* Container holding food cards */}

        {foods.map((food) => ( // 🔴 Loop through food items retrieved from database

          <div key={food.id} style={styles.foodCard}> {/* 🔴 Assign unique React key using database ID */}

            <div style={styles.imageContainer}> {/* Food image container */}

              <span style={styles.placeholder}>🍽️</span> {/* Placeholder if image is missing */}

              {food.image && ( // Display image only if filename exists

                <img
                  src={getImageUrl(food.image)} // Retrieve correct image URL
                  alt={food.name} // Describe food image
                  style={styles.image} // Apply image styling
                  onError={(e) => { // Handle missing image

                    e.currentTarget.style.display = "none"; // Hide broken image

                  }}
                />

              )}

            </div>

            <div style={styles.foodContent}> {/* Food information container */}

              <h2 style={styles.foodName}>

                {food.name} {/* 🔴 Display food name dynamically from database */}

              </h2>

              <p style={styles.description}>

                {food.description} {/* Display food description */}

              </p>

              <h3 style={styles.price}>

                ${Number(food.price).toFixed(2)} {/* Convert price to number and display two decimal places */}

              </h3>

              <button
                style={styles.button} // Apply button styling
                onClick={() => handleAddToCart(food)} // 🔴 Event handling sends selected food to the cart
              >

                🛒 Add to Cart

              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

// ==========================================
// CSS STYLING
// ==========================================

const styles = { // Store inline CSS styles

  page: {

    padding: "30px", // Inner page spacing
    background: "#f4f6f8", // Light gray background
    minHeight: "100vh" // Minimum full-screen height

  },

  heading: {

    textAlign: "center", // Center page title
    color: "#1f5068", // Dark blue text
    fontSize: "36px", // Heading size
    marginBottom: "10px" // Bottom spacing

  },

  subtitle: {

    textAlign: "center", // Center subtitle
    color: "#777", // Gray text
    marginBottom: "35px" // Space below subtitle

  },

  center: {

    textAlign: "center", // Center messages
    color: "#555" // Dark gray text

  },

  foodGrid: {

    display: "grid", // Use CSS Grid layout
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", // Create responsive food columns
    gap: "25px", // Space between food cards
    maxWidth: "1200px", // Limit menu width
    margin: "auto" // Center menu grid

  },

  foodCard: {

    background: "white", // White card background
    borderRadius: "12px", // Rounded corners
    overflow: "hidden", // Hide overflowing content
    boxShadow: "0 3px 12px #00000015", // Add card shadow
    display: "flex", // Use Flexbox
    flexDirection: "column" // Arrange image and information vertically

  },

  imageContainer: {

    height: "200px", // Set image container height
    position: "relative", // Position images inside container
    background: "#e8edf0", // Placeholder background
    display: "flex", // Use Flexbox
    justifyContent: "center", // Center placeholder horizontally
    alignItems: "center" // Center placeholder vertically

  },

  placeholder: {

    fontSize: "60px" // Set placeholder icon size

  },

  image: {

    position: "absolute", // Position image over placeholder
    top: 0, // Align image to top
    left: 0, // Align image to left
    width: "100%", // Fill container width
    height: "100%", // Fill container height
    objectFit: "cover" // Fill image area while preserving proportions

  },

  foodContent: {

    padding: "20px", // Inner card spacing
    display: "flex", // Use Flexbox
    flexDirection: "column", // Arrange information vertically
    flex: 1 // Fill available card space

  },

  foodName: {

    color: "#1f5068", // Dark blue food name
    fontSize: "22px", // Food name size
    margin: "0 0 10px" // Bottom spacing

  },

  description: {

    color: "#666", // Gray description
    fontSize: "15px", // Description size
    lineHeight: "1.5", // Space between text lines
    flex: 1 // Keep buttons aligned across cards
  },

  price: {

    color: "#198754", // Green price text
    fontSize: "23px", // Price text size
    margin: "15px 0" // Vertical spacing

  },

  button: {

    width: "100%", // Full-width button
    background: "#1f5068", // Dark blue background
    color: "white", // White button text
    border: "none", // Remove default border
    borderRadius: "7px", // Rounded corners
    padding: "13px", // Inner button spacing
    cursor: "pointer", // Display hand cursor
    fontSize: "16px", // Button text size
    fontWeight: "bold" // Bold button text

  },

  success: {

    display: "flex", // Arrange message and close button horizontally
    justifyContent: "space-between", // Separate message and button
    alignItems: "center", // Center elements vertically
    background: "#d1e7dd", // Light green background
    color: "#146c43", // Dark green text
    padding: "15px", // Inner spacing
    borderRadius: "8px", // Rounded corners
    maxWidth: "1170px", // Limit message width
    margin: "0 auto 20px" // Center message and add bottom spacing

  },

  closeButton: {

    background: "transparent", // Transparent background
    border: "none", // Remove border
    color: "#146c43", // Green text
    fontSize: "22px", // Close icon size
    cursor: "pointer" // Display hand cursor

  },

  error: {

    background: "#f8d7da", // Light red background
    color: "#842029", // Dark red text
    padding: "15px", // Inner spacing
    borderRadius: "8px", // Rounded corners
    textAlign: "center", // Center error text
    marginBottom: "20px" // Bottom spacing

  }

};

export default Menu; // 🔴 Export Menu component for App.js