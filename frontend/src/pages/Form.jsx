import React, { useState } from 'react';
import axios from 'axios';

const Form = () => {
  const [form, setForm] = useState({
    shareId: '',
    shareName: '',
    market_price: '',
    issueDate: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/shares', form);
      alert('Share submitted!');
      setForm({
        shareId: '',
        shareName: '',
        market_price: '',
        issueDate: '',
      });
    } catch (err) {
      alert('Error submitting share');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white p-8 rounded-xl shadow-md border border-gray-200"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Submit Share Details
        </h2>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Share ID
          </label>
          <input
            type="number"
            name="shareId"
            value={form.shareId}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Share Name
          </label>
          <input
            type="text"
            name="shareName"
            value={form.shareName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Market Price
          </label>
          <input
            type="number"
            name="market_price"
            value={form.market_price}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Issue Date
          </label>
          <input
            type="date"
            name="issueDate"
            value={form.issueDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition duration-200 text-white font-semibold py-2.5 rounded-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
