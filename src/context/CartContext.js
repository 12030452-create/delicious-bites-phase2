import { createContext, useContext, useState, useEffect } from "react"; // 🔴 Import React Context API and Hooks

const CartContext = createContext(null); // 🔴 Create a context to share shopping cart data

export function CartProvider({ children }) { // 🔴 Create provider that shares data with child components

  const [cart, setCart] = useState(() => { // 🔴 Initialize cart state using previously saved data

    try { // Handle invalid stored cart information

      const savedCart = localStorage.getItem("cart"); // Retrieve cart from browser storage

      const data = savedCart ? JSON.parse(savedCart) : []; // 🔴 Convert stored JSON into a JavaScript array

      return Array.isArray(data) ? data : []; // Return saved cart or an empty array

    } catch (error) { // Handle invalid JSON

      return []; // Start with an empty cart

    }

  });

  // ==========================================
  // SAVE CART IN LOCAL STORAGE
  // ==========================================

  useEffect(() => { // 🔴 Execute whenever the shopping cart changes

    localStorage.setItem("cart", JSON.stringify(cart)); // 🔴 Convert cart into JSON and save it in browser storage

  }, [cart]); // 🔴 Dependency array monitors cart changes

  // ==========================================
  // ADD FOOD TO CART
  // ==========================================

  function addToCart(food) { // Receive selected food item

    setCart((previousCart) => { // 🔴 Update state using its previous value

      const existingItem = previousCart.find( // 🔴 Search for an existing food item

        (item) => item.id === food.id // Compare food IDs

      );

      if (existingItem) { // Check whether food already exists in cart

        return previousCart.map((item) => // 🔴 Create an updated array without modifying the original

          item.id === food.id // Check if this is the selected food

            ? { ...item, quantity: Math.min(100, item.quantity + 1) } // 🔴 Copy item and increase quantity

            : item // Keep other items unchanged

        );

      }

      return [...previousCart, { ...food, quantity: 1 }]; // 🔴 Spread operator keeps existing items and adds new food

    });

  }

  // ==========================================
  // DECREASE FOOD QUANTITY
  // ==========================================

  function decreaseQuantity(id) { // Receive selected food ID

    setCart((previousCart) => // Update cart using previous state

      previousCart

        .map((item) => // 🔴 Loop through shopping cart items

          item.id === id // Find selected item

            ? { ...item, quantity: item.quantity - 1 } // Decrease quantity by one

            : item // Keep other items unchanged

        )

        .filter((item) => item.quantity > 0) // 🔴 Remove items when quantity reaches zero

    );

  }

  // ==========================================
  // REMOVE FOOD FROM CART
  // ==========================================

  function removeFromCart(id) { // Receive food ID to remove

    setCart((previousCart) => // Update shopping cart state

      previousCart.filter((item) => item.id !== id) // 🔴 Keep all items except the selected item

    );

  }

  // ==========================================
  // CLEAR SHOPPING CART
  // ==========================================

  function clearCart() { // Create function to empty shopping cart

    setCart([]); // 🔴 Replace cart with an empty array

  }

  // ==========================================
  // CALCULATE TOTAL PRICE
  // ==========================================

  const total = cart.reduce( // 🔴 Reduce the cart array into one total value

    (sum, item) => sum + Number(item.price) * item.quantity, // Multiply price by quantity and add to total

    0 // Start calculation from zero

  );

  // ==========================================
  // CALCULATE TOTAL NUMBER OF ITEMS
  // ==========================================

  const cartCount = cart.reduce( // Calculate total number of food items

    (sum, item) => sum + Number(item.quantity), // Add quantities together

    0 // Start counting from zero

  );

  // ==========================================
  // SHARE CART DATA BETWEEN COMPONENTS
  // ==========================================

  return ( // Return Context Provider

    <CartContext.Provider
      value={{ // 🔴 Share state and functions with child components

        cart, // Share shopping cart array

        addToCart, // Share function to add food

        decreaseQuantity, // Share function to decrease quantity

        removeFromCart, // Share function to remove food

        clearCart, // Share function to empty cart

        total, // Share total price

        cartCount // Share total number of items

      }}
    >

      {children} {/* 🔴 Render all components wrapped inside CartProvider */}

    </CartContext.Provider>

  );

}

// ==========================================
// CUSTOM REACT HOOK
// ==========================================

export function useCart() { // 🔴 Create custom Hook to access shared shopping cart data

  const context = useContext(CartContext); // 🔴 Retrieve values from CartContext

  if (!context) { // Check whether component is inside CartProvider

    throw new Error("useCart must be used inside CartProvider"); // Display configuration error

  }

  return context; // Return shared cart functions and data

}