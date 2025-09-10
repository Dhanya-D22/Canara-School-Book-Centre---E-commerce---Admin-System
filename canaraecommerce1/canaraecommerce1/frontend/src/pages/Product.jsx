import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";
import RelatedProduct from "../Components/RelatedProduct";

const Product = () => {
  const { productId } = useParams(); // Fetch id from URL
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null); // Initialize as null for conditional rendering
  const [image, setImage] = useState(""); // For selected image display
  const [quantity, setQuantity] = useState(1); // Manage quantity for the product

  useEffect(() => {
    // Fetch product data based on the id from the URL
    const product = products.find((item) => item.id === productId);
    if (product) {
      setProductData(product);
      setImage(product.image[0]); // Set the first image as default
    }
  }, [productId, products]);

  // Handle adding the product to the cart
  const handleAddToCart = () => {
    if (productData && quantity > 0) {
      addToCart(productData.id, quantity); // Pass product id and quantity
    } else {
      // Handle validation (e.g., show an alert if quantity is zero)
      alert("Please select a valid quantity.");
    }
  };

  return productData ? (
    <div className="border-t-2 pt-10">
      {/* Product Details Section */}
      <div className="flex flex-col sm:flex-row gap-12">
        {/* Product Images */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                key={index}
                src={item}
                alt={`Product ${index}`}
                onClick={() => setImage(item)}
                className="cursor-pointer w-[24%] sm:w-full sm:mb-3"
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} alt={productData.name} className="w-full h-auto" />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl">{productData.name}</h1>
          <p className="mt-5 text-3xl font-medium">
            {currency} {productData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">{productData.description}</p>

          {/* Quantity Selector */}
          <div className="mt-5">
            <label htmlFor="quantity" className="text-lg font-medium">
              Quantity:
            </label>
            <input
              type="number"
              id="quantity"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, e.target.value))}
              className="border px-3 py-2 mt-2 w-16"
            />
          </div>

          <button
            onClick={handleAddToCart}
            className="bg-black text-white px-8 py-3 mt-5"
          >
            ADD TO CART
          </button>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProduct
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div>Product not found!</div>
  );
};

export default Product;
