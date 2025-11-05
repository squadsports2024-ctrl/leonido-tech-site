import React from 'react';

const Button = ({ modal, classsName, ...props }) => {
    if (modal === 'primary') {
        <button className="bg-white px-5 py-3 text-black rounded font-medium hover:bg-orange-400 hover:text-white">
            Know More
        </button>
    }
}