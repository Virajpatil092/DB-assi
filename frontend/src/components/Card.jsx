import axios from 'axios';
import React from 'react';

const Card = ({ shareId, shareName, market_price, issueDate }) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/shares/${id}`);
      alert('Share deleted!');
    } catch (error) {
      console.error('Error deleting share:', error);
      alert('Failed to delete share');
    }
  };

  return (
    <div className="bg-white shadow-md hover:shadow-xl transition-shadow border border-gray-200 rounded-xl p-6 max-w-md w-full mx-auto my-4">
      <h3 className="text-xl font-semibold text-gray-800 mb-3">
        📈 Share ID: <span className="text-blue-600">{shareId}</span>
      </h3>

      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-medium">Name:</span> {shareName}
        </p>
        <p>
          <span className="font-medium">Market Price:</span> ₹{market_price}
        </p>
        <p>
          <span className="font-medium">Issue Date:</span> {issueDate}
        </p>
      </div>

      <button
        onClick={() => handleDelete(shareId)}
        className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors"
      >
        🗑 Delete Share
      </button>
    </div>
  );
};

export default Card;
