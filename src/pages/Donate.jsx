// src/pages/Donate.tsx
import React, { useState } from 'react';
import { FaHospital } from "react-icons/fa";
import { FaHandshake } from "react-icons/fa";
import { FaGift } from "react-icons/fa6";
import { HiSpeakerphone } from "react-icons/hi";
import { FaStar } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { GiUpgrade } from "react-icons/gi";


const Donate = () => {
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState('one-time');

  const presetAmounts = ['25', '50', '100', '250', '500'];

  const impactExamples = [
    { amount: '$25', impact: 'Provides basic medical supplies for 5 patients' },
    { amount: '$50', impact: 'Covers vaccination costs for 10 children' },
    { amount: '$100', impact: 'Supports emergency medical care for 2 patients' },
    { amount: '$250', impact: 'Funds a mobile clinic visit to a remote village' },
  ];

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmount = (amount) => {
    setCustomAmount(amount);
    setDonationAmount('');
  };

  const getSelectedAmount = () => {
    return customAmount || donationAmount;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Make a Difference Today
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your donation helps us provide life-saving medical care to communities in need.
              Every contribution matters.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Donation Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Make a Donation
                </h2>

                {/* Donation Type */}
                <div className="mb-8">
                  <label className="block text-gray-700 font-semibold mb-4">
                    Donation Type
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setDonationType('one-time')}
                      className={`p-4 rounded-lg border-2 text-center font-semibold transition-colors ${donationType === 'one-time'
                          ? 'border-primary bg-blue-50 text-primary'
                          : 'border-gray-300 text-gray-600 hover:border-primary'
                        }`}
                    >
                      One-time Donation
                    </button>
                    <button
                      onClick={() => setDonationType('monthly')}
                      className={`p-4 rounded-lg border-2 text-center font-semibold transition-colors ${donationType === 'monthly'
                          ? 'border-primary bg-blue-50 text-primary'
                          : 'border-gray-300 text-gray-600 hover:border-primary'
                        }`}
                    >
                      Monthly Donation
                    </button>
                  </div>
                </div>

                {/* Amount Selection */}
                <div className="mb-8">
                  <label className="block text-gray-700 font-semibold mb-4">
                    Select Amount (USD)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    {presetAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => handleAmountSelect(amount)}
                        className={`p-4 rounded-lg border-2 text-center font-semibold transition-colors ${donationAmount === amount
                            ? 'border-primary bg-blue-50 text-primary'
                            : 'border-gray-300 text-gray-600 hover:border-primary'
                          }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Or enter custom amount:
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        type="number"
                        value={customAmount}
                        onChange={(e) => handleCustomAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Donor Information */}
                <div className="space-y-4 mb-8">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Your Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />

                  <textarea
                    placeholder="Optional: Add a message or dedication"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  ></textarea>
                </div>

                {/* Donate Button */}
                <button
                  disabled={!getSelectedAmount()}
                  className={`w-full py-4 rounded-lg font-semibold text-white transition-colors ${getSelectedAmount()
                      ? 'bg-primary hover:bg-blue-600'
                      : 'bg-gray-400 cursor-not-allowed'
                    }`}
                >
                  {donationType === 'monthly' ? 'Donate Monthly' : 'Donate Now'}
                  {getSelectedAmount() && ` $${getSelectedAmount()}`}
                </button>

                <p className="text-sm text-gray-500 mt-4 text-center">
                  Your donation is secure and tax-deductible.
                </p>
              </div>
            </div>

            {/* Impact Sidebar */}
            <div className="space-y-6">
              {/* Impact Examples */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Your Impact
                </h3>
                <div className="space-y-4">
                  {impactExamples.map((example, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-green-600 font-semibold">✓</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{example.amount}</p>
                        <p className="text-sm text-gray-600">{example.impact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Other Ways to Help */}
              <div className="bg-primary text-black rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">
                  Other Ways to Help
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2">
                    <span><FaHospital /></span>
                    <span>Become a Medical Volunteer</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span><FaHandshake /></span>
                    <span>Corporate Partnerships</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span><FaGift /></span>
                    <span>In-Kind Donations</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span><HiSpeakerphone /></span>
                    <span>Spread the Word</span>
                  </li>
                </ul>
              </div>

              {/* Trust Indicators */}
              <div className="bg-gray-100 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-800 mb-2">
                  Trusted & Transparent
                </h4>
                <p className="text-sm text-gray-600">
                  92% of donations go directly to medical programs
                </p>
                <div className="mt-3 justify-center space-x-4 text-xs text-black-500">
                  <span><FaStar /> 4.8/5 Rating</span>
                  <span><FaLock /> Secure</span>
                  <span> <GiUpgrade />Transparent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;