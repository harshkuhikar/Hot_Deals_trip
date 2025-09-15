import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Plane, Clock, ArrowRight, Filter, SortAsc } from 'lucide-react';
import { mockFlights } from '../data/mockData';
import { Flight } from '../types';

const FlightSearchPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [filteredFlights, setFilteredFlights] = useState<Flight[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'departure'>('price');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);

  const searchData = {
    from: searchParams.get('from') || '',
    to: searchParams.get('to') || '',
    departure: searchParams.get('departureDate') || '',
    return: searchParams.get('returnDate') || '',
    travelers: parseInt(searchParams.get('travelers') || '1'),
    class: searchParams.get('class') || 'economy',
    tripType: searchParams.get('tripType') as 'oneway' | 'roundtrip' || 'oneway'
  };

  useEffect(() => {
    const searchFlights = async () => {
      try {
        const response = await fetch(`/api/flights/search?${searchParams.toString()}`);
        if (response.ok) {
          const data = await response.json();
          setFlights(data.flights || []);
          setFilteredFlights(data.flights || []);
        } else {
          // Fallback to mock data if API fails
          const filtered = mockFlights.filter(flight => 
            flight.from.toLowerCase().includes(searchData.from.toLowerCase()) &&
            flight.to.toLowerCase().includes(searchData.to.toLowerCase())
          );
          setFlights(filtered);
          setFilteredFlights(filtered);
        }
      } catch (error) {
        console.error('Flight search error:', error);
        // Fallback to mock data
        const filtered = mockFlights.filter(flight => 
          flight.from.toLowerCase().includes(searchData.from.toLowerCase()) &&
          flight.to.toLowerCase().includes(searchData.to.toLowerCase())
        );
        setFlights(filtered);
        setFilteredFlights(filtered);
      }
    };

    if (searchData.from && searchData.to) {
      searchFlights();
    }
  }, [searchData.from, searchData.to]);

  useEffect(() => {
    let filtered = [...flights];

    // Filter by price range
    filtered = filtered.filter(flight => 
      flight.price >= priceRange[0] && flight.price <= priceRange[1]
    );

    // Filter by selected airlines
    if (selectedAirlines.length > 0) {
      filtered = filtered.filter(flight => 
        selectedAirlines.includes(flight.airline)
      );
    }

    // Sort flights
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration);
        case 'departure':
          return a.departure.localeCompare(b.departure);
        default:
          return 0;
      }
    });

    setFilteredFlights(filtered);
  }, [flights, sortBy, priceRange, selectedAirlines]);

  const airlines = [...new Set(mockFlights.map(flight => flight.airline))];

  const handleAirlineFilter = (airline: string) => {
    setSelectedAirlines(prev => 
      prev.includes(airline) 
        ? prev.filter(a => a !== airline)
        : [...prev, airline]
    );
  };

  const handleBookFlight = (flight: Flight) => {
    navigate(`/flight/${flight.id}`, { 
      state: { flight, searchData } 
    });
  };

  if (!searchData.from || !searchData.to) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Invalid Search</h2>
          <p className="text-gray-600 mb-6">Please provide valid search criteria</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Search Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-lg">{searchData.from}</span>
                <ArrowRight className="w-5 h-5 text-gray-400" />
                <span className="font-semibold text-lg">{searchData.to}</span>
              </div>
              <div className="text-gray-600">
                {new Date(searchData.departure).toLocaleDateString()}
              </div>
              <div className="text-gray-600">
                {searchData.travelers} Traveler{searchData.travelers > 1 ? 's' : ''}
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Modify Search
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filters
              </h3>

              {/* Sort By */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Sort By</h4>
                <div className="space-y-2">
                  {[
                    { value: 'price', label: 'Price (Low to High)' },
                    { value: 'duration', label: 'Duration' },
                    { value: 'departure', label: 'Departure Time' }
                  ].map(option => (
                    <label key={option.value} className="flex items-center">
                      <input
                        type="radio"
                        name="sortBy"
                        value={option.value}
                        checked={sortBy === option.value}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="mr-2"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="50000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹0</span>
                    <span>₹{priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Airlines */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Airlines</h4>
                <div className="space-y-2">
                  {airlines.map(airline => (
                    <label key={airline} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedAirlines.includes(airline)}
                        onChange={() => handleAirlineFilter(airline)}
                        className="mr-2"
                      />
                      <span className="text-sm">{airline}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Flight Results */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">
                {filteredFlights.length} flights found
              </h2>
              <div className="flex items-center space-x-2">
                <SortAsc className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Sorted by {sortBy}</span>
              </div>
            </div>

            <div className="space-y-4">
              {filteredFlights.map(flight => (
                <div key={flight.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-1">{flight.airline}</div>
                        <div className="font-semibold text-gray-800">{flight.flightNumber}</div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-xl font-bold text-gray-800">{flight.departure}</div>
                          <div className="text-sm text-gray-600">{flight.from}</div>
                        </div>
                        
                        <div className="flex flex-col items-center">
                          <div className="text-sm text-gray-600 mb-1">{flight.duration}</div>
                          <div className="flex items-center">
                            <div className="w-8 h-px bg-gray-300"></div>
                            <Plane className="w-4 h-4 text-blue-600 mx-2" />
                            <div className="w-8 h-px bg-gray-300"></div>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-xl font-bold text-gray-800">{flight.arrival}</div>
                          <div className="text-sm text-gray-600">{flight.to}</div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">₹{flight.price.toLocaleString()}</div>
                      {flight.originalPrice && (
                        <div className="text-sm text-gray-500 line-through">₹{flight.originalPrice.toLocaleString()}</div>
                      )}
                      <div className="text-xs text-gray-600 mb-3">{flight.class}</div>
                      <button
                        onClick={() => handleBookFlight(flight)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-4">
                        <span>Aircraft: {flight.aircraft}</span>
                        <span>Class: {flight.class}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>Duration: {flight.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredFlights.length === 0 && (
                <div className="text-center py-12">
                  <Plane className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No flights found</h3>
                  <p className="text-gray-500">Try adjusting your filters or search criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightSearchPage;