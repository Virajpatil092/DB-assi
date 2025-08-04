import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Share = () => {
  const { id } = useParams();
  const [share, setShare] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/shares/${id}`)
      .then((res) => {
        setShare(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch share data');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading share details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  if (!share) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 border border-gray-200">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          📄 {share.shareName}
        </h2>
        <div className="space-y-4 text-gray-700 text-lg">
          <p>
            <span className="font-medium">🔹 Share ID:</span>{' '}
            <span className="text-gray-800">{share.shareId}</span>
          </p>
          <p>
            <span className="font-medium">💰 Market Price:</span>{' '}
            ₹{share.market_price}
          </p>
          <p>
            <span className="font-medium">📅 Issue Date:</span>{' '}
            {share.issueDate}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Share;
