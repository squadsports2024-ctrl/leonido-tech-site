// ServiceCard.js
import React from 'react';

const ServiceCard = ({ title, description }) => {
  return (
    <div
      data-aos="zoom-in-up"
      data-aos-offset="100"
      data-aos-duration="600"
      className="bg-white rounded-md shadow-md p-5 border border-gary-200"
    >
      <h3 className="text-xl pb-3 text-black font-semibold">{title}</h3>
      <p className="text-md font-medium text-gray-600">{description}</p>
    </div>
  );
};

export default ServiceCard;
