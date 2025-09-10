import PropTypes from "prop-types";
import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { Link } from "react-router-dom";

// Use default parameter values for image
const ProductItem = ({ id, image = [], name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link className="text-gray-700" to={`/product/${id}`}>
      <div className="overflow-hidden">
        {image && image.length > 0 ? (
          <img
            className="hover:scale-110 transition ease-in-out"
            src={image[0]}
            alt={name}
          />
        ) : (
          <div className="bg-gray-200 w-full h-48 flex items-center justify-center text-gray-500">
            No Image Available
          </div>
        )}
      </div>
      <p className="pt-3 pb-1 text-sm">{name}</p>
      <p className="text-sm font-medium">
        {currency} {price}
      </p>
    </Link>
  );
};

ProductItem.propTypes = {
  id: PropTypes.string.isRequired, // Use `id` as it's MongoDB's default
  image: PropTypes.arrayOf(PropTypes.string), // Optional, handle cases where `image` is not provided
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default ProductItem;
