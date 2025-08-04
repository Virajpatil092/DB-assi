import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

const Home = () => {
  const [shares, setShares] = useState([]);

  useEffect(() => {
    const fetchShares = async () => {
      try {
        const response = await axios.get('http://localhost:8080/shares');
        setShares(response.data);
      } catch (error) {
        console.error('Error fetching shares:', error);
      }
    };

    fetchShares();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-3xl flex justify-between items-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
          📊 Share Listings
        </h1>
        <Link to="/form">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition">
            ➕ Add New Share
          </button>
        </Link>
      </div>

      {shares.length === 0 ? (
        <p className="text-gray-600 text-lg mt-20">No shares available. Add some!</p>
      ) : (
        <div className="w-full max-w-3xl grid grid-cols-1 gap-6">
          {shares.map((share) => (
            <Link key={share.shareId} to={`/share/${share.shareId}`}>
              <Card
                shareId={share.shareId}
                shareName={share.shareName}
                market_price={share.market_price}
                issueDate={share.issueDate}
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
