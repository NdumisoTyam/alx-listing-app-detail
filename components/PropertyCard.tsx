import { PropertyProps } from "@/interfaces";
import React, { useState, useEffect } from "react";

// Re-usable StarIcon component
const StarIcon = () => (
  <svg
    className="w-5 h-5 text-yellow-400"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902  0l1.286 3.957a1 1 0 00.95.69h4.162c.969  
      0 1.371 1.24.588 1.81l-3.368 2.446a1 1  
      0 00-.364 1.118l1.287 3.957c.3.921-.755  
      1.688-1.54 1.118l-3.368-2.446a1 1  
      0 00-1.175 0l-3.368 2.446c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1  
      1 0 00-.364-1.118L2.064 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1  
      1 0 00.95-.69L9.049 2.927z" />
  </svg>
);

interface PropertyCardProps {
  property: PropertyProps;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  // client-only formatting to avoid SSR mismatch
  const [formattedPrice, setFormattedPrice] = useState<string>(
    property.price.toString()
  );

  useEffect(() => {
    setFormattedPrice(property.price.toLocaleString());
  }, [property.price]);

  const {
    image,
    name,
    price,
    discount,
    rating,
    address: { city, country },
  } = property;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover"
          loading="lazy"
        />

        {discount && discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-xl font-semibold mb-1 truncate">{name}</h3>
        <p className="text-gray-600 text-sm mb-3">
          {city}, {country}
        </p>

        <div className="flex justify-between items-center">
          <p className="text-lg font-bold text-gray-800">
            ${formattedPrice}
            <span className="text-sm font-normal text-gray-500"> / night</span>
          </p>

          <div className="flex items-center space-x-1">
            <StarIcon />
            <span className="font-semibold text-gray-700">
              {rating.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;