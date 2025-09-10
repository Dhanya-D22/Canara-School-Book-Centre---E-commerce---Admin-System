import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import Title from "../Components/Title";
import CartTotal from "../Components/CartTotal";
import { assets } from "../assets/assets";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = Object.entries(cartItems).map(([itemId, quantity]) => {
        const product = products.find((product) => product._id === itemId);
        return product ? { ...product, quantity } : null;
      }).filter(Boolean);
      setCartData(tempData);
    }
  }, [cartItems, products]);

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <Title text1="YOUR" text2="CART" />
      </div>
      <div>
        {cartData.map((item, index) => (
          <div key={index} className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4">
            <div className="flex items-start gap-6">
              <img className="w-16 sm:w-20" src={item.image[0]} alt={item.name} />
              <div>
                <p className="text-xs sm:text-lg font-medium">{item.name}</p>
                <p>{currency} {item.price}</p>
              </div>
            </div>
            <input
              type="number"
              min={1}
              className="border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1"
              defaultValue={item.quantity}
              onChange={(e) => {
                const value = Number(e.target.value);
                updateQuantity(item.id, value > 0 ? value : 0);
              }}
            />
            <img
              src={assets.binicon}
              alt="Remove"
              className="w-8 sm:w-9 cursor-pointer"
              onClick={() => updateQuantity(item.id, 0)}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <div className="w-full text-end">
            <button
              className="bg-black text-white text-sm my-8 px-8 py-3"
              onClick={() => navigate("/PlaceOrder")}
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
