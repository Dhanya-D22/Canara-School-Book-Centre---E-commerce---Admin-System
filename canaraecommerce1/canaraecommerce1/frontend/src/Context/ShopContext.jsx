import PropTypes from "prop-types";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "Rs";
  const delivery_fee = 10;

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  // Fetch products from the backend
  const getProductsData = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/product/list`);
      if (response.data.success) {
        const productsWithId = response.data.products.map((product, index) => ({
          ...product,
          id: product._id || index.toString(),
        }));
        setProducts(productsWithId);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch products.");
    }
  };

  // Add to cart
  const addToCart = async (itemId) => {
    let cartData = structuredClone(cartItems);
  
    if (cartData[itemId]) {
      cartData[itemId] += 1; // Increment quantity if the item already exists in the cart
    } else {
      cartData[itemId] = 1; // Initialize quantity to 1 for new items
    }
  
    setCartItems(cartData);
  
    if (token) {
      try {
        await axios.post(`http://localhost:5000/api/cart/add`, { itemId }, { headers: { token } });

      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch products.");
      }
    }
  };

  // Update quantity of a specific item in the cart
const updateQuantity = async (itemId, quantity) => {
  let cartData = structuredClone(cartItems);

  cartData[itemId] = quantity; // Update the quantity for the given itemId

  setCartItems(cartData);

  if (token) {
    try {
      await axios.post(
        `http://localhost:5000/api/cart/update`,
        { itemId, quantity }, // Send both itemId and quantity to the backend
        { headers: { token } }
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to update cart.");
    }
  }
};

  

  // Get total cart item count
  const getCartCount = () => {
    return Object.values(cartItems).reduce((count, quantity) => count + quantity, 0);
  };

  

  // Calculate total cart amount
  const getCartAmount = () => {
    return Object.entries(cartItems).reduce((total, [itemId, quantity]) => {
      const product = products.find((product) => product.id === itemId);
      if (product) {
        total += product.price * quantity;
      }
      return total;
    }, 0);
  };

  // Fetch user cart from the backend authToken
  const getUserCart = async (token) => {
    try {
      const response = await axios.post(
        `http://localhost:5000/api/cart/get`,
        {},
        { headers: { token: token } }
      );
      if (response.data.success) {
        setCartItems(response.data.cartItems || {});
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch user cart.");
    }
  };

  useEffect(() => {
    if (!token && localStorage.getItem("token")) {
      const savedToken = localStorage.getItem("token");
      setToken(savedToken);
      getUserCart(savedToken);
    }
  }, []);

  useEffect(() => {
    getProductsData();
  }, []);

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    token,
    setToken,
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

ShopContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ShopContextProvider;
