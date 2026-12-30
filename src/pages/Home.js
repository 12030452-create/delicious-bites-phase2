import { Link } from "react-router-dom"; // 🔴 Import React Router Link

function Home() { // Create Home component

  const year = new Date().getFullYear(); // Retrieve current year automatically

  return ( // 🔴 Return JSX interface

    <div style={styles.page}> {/* Main Home page container */}

      <section style={styles.hero}> {/* Main welcome section */}

        <div style={styles.heroContent}> {/* Welcome information */}

          <h1 style={styles.title}>

            Welcome to Delicious Bites

          </h1>

          <p style={styles.subtitle}>

            Fresh ingredients, delicious meals, delivered to your door.

          </p>

          <Link to="/menu" style={styles.button}> {/* 🔴 Navigate to Menu without reloading */}

            Explore Our Menu →

          </Link>

        </div>

      </section>

      <section style={styles.services}> {/* Restaurant features section */}

        <h2 style={styles.heading}>

          Why Choose Us?

        </h2>

        <div style={styles.grid}> {/* Responsive feature cards */}

          {features.map((feature) => ( // 🔴 Dynamically display features using map

            <div key={feature.id} style={styles.card}> {/* 🔴 Unique key for each feature */}

              <div style={styles.icon}>

                {feature.icon} {/* Display feature icon */}

              </div>

              <h3 style={styles.cardTitle}>

                {feature.title} {/* Display feature title */}

              </h3>

              <p style={styles.description}>

                {feature.description} {/* Display feature description */}

              </p>

            </div>

          ))}

        </div>

      </section>

      <footer style={styles.footer}> {/* Website footer */}

        <div style={styles.footerContent}> {/* Footer information container */}

          <div style={styles.footerSection}> {/* Restaurant information */}

            <h2>Delicious Bites 🍔</h2>

            <p style={styles.footerText}>

              Enjoy your favorite meals from the comfort of your home.

            </p>

          </div>

          <div style={styles.footerSection}> {/* About section */}

            <h3>About Us</h3>

            <p style={styles.footerText}>

              Delicious Bites is an online restaurant offering a variety
              of meals with convenient ordering and delivery.

            </p>

          </div>

          <div style={styles.footerSection}> {/* Contact section */}

            <h3>Contact Us</h3>

            <p style={styles.footerText}>📍 Beirut, Lebanon</p>

            <p style={styles.footerText}>📞 +961 XX XXX XXX</p>

            <p style={styles.footerText}>✉️ info@example.com</p>

          </div>

        </div>

        <div style={styles.copyright}> {/* Copyright section */}

          © {year} Delicious Bites. All rights reserved. {/* Display current year */}

        </div>

      </footer>

    </div>

  );

}

// ==========================================
// RESTAURANT FEATURES
// ==========================================

const features = [ // 🔴 Array of JavaScript objects

  {
    id: 1, // Unique feature identifier
    icon: "🍔", // Feature icon
    title: "Fresh Food", // Feature title
    description: "Enjoy a variety of freshly prepared meals." // Feature description
  },

  {
    id: 2, // Unique feature identifier
    icon: "🛵", // Feature icon
    title: "Home Delivery", // Feature title
    description: "Order your favorite meals directly to your door." // Feature description
  },

  {
    id: 3, // Unique feature identifier
    icon: "📱", // Feature icon
    title: "Easy Ordering", // Feature title
    description: "Browse our menu and place your order in a few clicks." // Feature description
  },

  {
    id: 4, // Unique feature identifier
    icon: "📦", // Feature icon
    title: "Order Tracking", // Feature title
    description: "Check your order status through your dashboard." // Feature description
  }

];

// ==========================================
// CSS STYLING
// ==========================================

const styles = {

  page: {
    background: "#f4f6f8", // Light gray background
    minHeight: "100vh" // Minimum full-screen height
  },

  hero: {
    minHeight: "420px", // Welcome section height
    display: "flex", // Use Flexbox
    justifyContent: "center", // Center horizontally
    alignItems: "center", // Center vertically
    textAlign: "center", // Center text
    padding: "40px 20px", // Section spacing
    backgroundColor: "#1f5068", // Fallback background color
    backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url("${process.env.PUBLIC_URL}/images/burger.jpg")`, // Food background with dark overlay
    backgroundSize: "cover", // Cover entire hero section
    backgroundPosition: "center", // Center background image
    color: "white" // White text
  },

  heroContent: {
    maxWidth: "800px" // Limit welcome content width
  },

  title: {
    fontSize: "clamp(32px, 5vw, 58px)", // Responsive heading size
    marginBottom: "20px", // Bottom spacing
    fontWeight: "bold" // Bold heading
  },

  subtitle: {
    fontSize: "20px", // Subtitle font size
    marginBottom: "30px", // Bottom spacing
    lineHeight: "1.6" // Line spacing
  },

  button: {
    display: "inline-block", // Display link as button
    background: "#198754", // Green background
    color: "white", // White text
    padding: "15px 28px", // Button spacing
    textDecoration: "none", // Remove underline
    borderRadius: "8px", // Rounded corners
    fontSize: "18px", // Text size
    fontWeight: "bold" // Bold text
  },

  services: {
    maxWidth: "1200px", // Maximum section width
    margin: "auto", // Center section
    padding: "50px 25px" // Section spacing
  },

  heading: {
    color: "#1f5068", // Dark blue heading
    textAlign: "center", // Center heading
    fontSize: "32px", // Heading size
    marginBottom: "35px" // Bottom spacing
  },

  grid: {
    display: "grid", // Use CSS Grid
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", // Responsive columns
    gap: "20px" // Space between cards
  },

  card: {
    background: "white", // White background
    padding: "25px", // Inner spacing
    borderRadius: "12px", // Rounded corners
    textAlign: "center", // Center contents
    boxShadow: "0 3px 12px #00000012" // Card shadow
  },

  icon: {
    fontSize: "45px", // Icon size
    marginBottom: "15px" // Bottom spacing
  },

  cardTitle: {
    color: "#1f5068", // Dark blue text
    fontSize: "21px" // Title size
  },

  description: {
    color: "#666", // Gray text
    lineHeight: "1.6" // Line spacing
  },

  footer: {
    background: "#1f5068", // Dark blue background
    color: "white", // White text
    padding: "35px 25px 15px" // Footer spacing
  },

  footerContent: {
    display: "flex", // Horizontal footer sections
    justifyContent: "space-between", // Separate sections
    flexWrap: "wrap", // Responsive wrapping
    gap: "30px", // Section spacing
    maxWidth: "1200px", // Maximum footer width
    margin: "auto" // Center footer content
  },

  footerSection: {
    flex: "1 1 250px" // Responsive footer column width
  },

  footerText: {
    color: "#e2e8f0", // Light gray text
    lineHeight: "1.7", // Line spacing
    fontSize: "15px" // Text size
  },

  copyright: {
    borderTop: "1px solid #ffffff40", // Footer divider
    marginTop: "25px", // Upper spacing
    paddingTop: "18px", // Inner spacing
    textAlign: "center", // Center copyright
    fontSize: "14px" // Copyright text size
  }

};

export default Home; // 🔴 Export Home component for App.js