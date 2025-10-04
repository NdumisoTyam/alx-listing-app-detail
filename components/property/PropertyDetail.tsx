import React from "react";
import { PropertyProps } from "@/interfaces";

interface PropertyDetailProps {
  property: PropertyProps;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property }) => {
  const {
    name,
    image,
    description,
    price,
    discount,
    rating,
    address: { street, city, state, country },
  } = property;

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <img
        src={image}
        alt={name}
        className="w-full h-64 object-cover"
        loading="lazy"
      />

      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-2">{name}</h1>
        <p className="text-gray-600 mb-4">
          {street}, {city}, {state}, {country}
        </p>

        <div className="flex items-baseline mb-4 space-x-3">
          <span className="text-2xl font-bold">${price.toLocaleString()}</span>
          <span className="text-sm text-gray-500">/ night</span>
          {discount > 0 && (
            <span className="px-2 py-1 bg-red-500 text-white text-sm rounded">
              {discount}% OFF
            </span>
          )}
        </div>

        <p className="mb-6">{description}</p>

        <div className="flex items-center space-x-2">
          <svg
            className="w-5 h-5 text-yellow-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902  0l1.286 3.957a1 1 0 00.95.69h4.162c.969  0 1.371 1.24.588 1.81l-3.368 2.446a1 1  0 00-.364 1.118l1.287 3.957c.3.921-.755  1.688-1.54 1.118l-3.368-2.446a1 1  0 00-1.175 0l-3.368 2.446c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1  1 0 00-.364-1.118L2.064 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1  1 0 00.95-.69L9.049 2.927z" />
          </svg>
          <span className="font-semibold text-gray-800">
            {rating.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;