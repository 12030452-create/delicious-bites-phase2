function Footer() {

  return (

    <footer style={styles.footer}>

      <div style={styles.container}>

        {/* ======================================
            ABOUT US
        ====================================== */}

        <div style={styles.section}>

          <h2 style={styles.logo}>
            Delicious Bites 🍔
          </h2>

          <p style={styles.description}>
            Fresh ingredients, delicious meals and
            convenient delivery. Enjoy your favorite
            food from the comfort of your home.
          </p>

        </div>

        {/* ======================================
            CONTACT INFORMATION
        ====================================== */}

        <div style={styles.section}>

          <h3 style={styles.heading}>
            Contact Us
          </h3>

          <p style={styles.text}>
            📍 Beirut, Lebanon
          </p>

          <p style={styles.text}>
            📞 +961 XX XXX XXX
          </p>

          <p style={styles.text}>
            ✉️ Restaurant email
          </p>

        </div>

        {/* ======================================
            OPENING HOURS
        ====================================== */}

        <div style={styles.section}>

          <h3 style={styles.heading}>
            Opening Hours
          </h3>

          <p style={styles.text}>
            Monday – Sunday
          </p>

          <p style={styles.text}>
            10:00 AM – 12:00 AM
          </p>

          <p style={styles.text}>
            💵 Cash on Delivery
          </p>

        </div>

      </div>

      {/* Copyright section */}

      <div style={styles.bottom}>

        © {new Date().getFullYear()} Delicious Bites.
        All rights reserved.

      </div>

    </footer>

  );

}

// ==========================================
// FOOTER STYLES
// ==========================================

const styles = {

  footer: {
    background: "#163b4d",
    color: "white",
    padding: "30px 25px 15px"
  },

  container: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "auto"
  },

  section: {
    minWidth: 0
  },

  logo: {
    fontSize: "24px",
    marginTop: 0,
    marginBottom: "12px",
    color: "white"
  },

  heading: {
    fontSize: "18px",
    marginTop: 0,
    marginBottom: "15px",
    color: "white"
  },

  description: {
    color: "#d0dfe7",
    fontSize: "14px",
    lineHeight: "1.7",
    maxWidth: "330px"
  },

  text: {
    color: "#d0dfe7",
    fontSize: "14px",
    margin: "8px 0",
    overflowWrap: "anywhere"
  },

  bottom: {
    borderTop: "1px solid #ffffff30",
    marginTop: "25px",
    paddingTop: "15px",
    textAlign: "center",
    color: "#d0dfe7",
    fontSize: "13px"
  }

};

export default Footer;