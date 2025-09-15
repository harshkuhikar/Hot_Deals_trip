import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Calendar, Users, MapPin, Search } from 'lucide-react';
import { cities } from '../data/mockData';

const Hero = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState('roundtrip');
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    departure: '',
    return: '',
    travelers: '1',
    class: 'economy'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.from || !formData.to || !formData.departure) {
      alert('Please fill in all required fields');
      return;
    }

    const searchParams = new URLSearchParams({
      from: formData.from,
      to: formData.to,
      departureDate: formData.departure,
      travelers: formData.travelers,
      class: formData.class,
      tripType
    });

    if (tripType === 'roundtrip' && formData.return) {
      searchParams.append('returnDate', formData.return);
    }

    navigate(`/flights/search?${searchParams.toString()}`);
  };

  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 min-h-[600px] flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 opacity-10">
          <Plane className="w-32 h-32 text-blue-600 transform rotate-45" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-10">
          <Plane className="w-24 h-24 text-orange-500 transform -rotate-12" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
            Let's Enjoy Your Trip With <br />
            <span className="text-blue-600">Hot Deals</span><span className="text-orange-500">Trip</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Experience luxury trips with adventure and comfort. Book your dream destination 
            with unbeatable deals and premium service.
          </p>
        </div>

        {/* Flight Search Form */}
        <div className="bg-white rounded-lg shadow-xl p-6 md:p-8 max-w-6xl mx-auto">
          {/* Trip Type Toggle */}
          <div className="flex items-center mb-6">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setTripType('oneway')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  tripType === 'oneway'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                One Way
              </button>
              <button
                onClick={() => setTripType('roundtrip')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  tripType === 'roundtrip'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Round Trip
              </button>
            </div>
          </div>

          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
              {/* From */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <select
                    name="from"
                    value={formData.from}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select departure city</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* To */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <select
                    name="to"
                    value={formData.to}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select destination city</option>
                    {cities.filter(city => city !== formData.from).map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Departure Date */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Departure</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    name="departure"
                    value={formData.departure}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Return Date */}
              {tripType === 'roundtrip' && (
                <div className="lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Return</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      name="return"
                      value={formData.return}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Travelers */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Traveler(s)</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <select
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="1">1 Traveler</option>
                    <option value="2">2 Travelers</option>
                    <option value="3">3 Travelers</option>
                    <option value="4">4 Travelers</option>
                    <option value="5">5+ Travelers</option>
                  </select>
                </div>
              </div>

              {/* Class */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                <select
                  name="class"
                  value={formData.class}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="economy">Economy</option>
                  <option value="premium">Premium Economy</option>
                  <option value="business">Business</option>
                  <option value="first">First Class</option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors inline-flex items-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>Search Flights</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Hero;