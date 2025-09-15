import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Calendar, Clock } from 'lucide-react';

const FlightDeals = () => {
  const navigate = useNavigate();

  const deals = [
    {
      id: 1,
      from: 'Surat',
      to: 'Goa',
      price: '₹4,999',
      originalPrice: '₹7,999',
      duration: '2h 15m',
      date: 'Jan 15 - Jan 20',
      image: 'https://images.pexels.com/photos/1586298/pexels-photo-1586298.jpeg?auto=compress&cs=tinysrgb&w=400',
      savings: '37% OFF'
    },
    {
      id: 2,
      from: 'Mumbai',
      to: 'Dubai',
      price: '₹14,999',
      originalPrice: '₹22,999',
      duration: '3h 30m',
      date: 'Feb 10 - Feb 15',
      image: 'https://images.pexels.com/photos/162031/dubai-tower-arab-khalifa-162031.jpeg?auto=compress&cs=tinysrgb&w=400',
      savings: '35% OFF'
    },
    {
      id: 3,
      from: 'Delhi',
      to: 'Dubai',
      price: '₹12,999',
      originalPrice: '₹19,999',
      duration: '3h 15m',
      date: 'Mar 5 - Mar 12',
      image: 'https://images.pexels.com/photos/325193/pexels-photo-325193.jpeg?auto=compress&cs=tinysrgb&w=400',
      savings: '35% OFF'
    },
    {
      id: 4,
      from: 'Abu Dhabi',
      to: 'Mumbai',
      price: '₹13,999',
      originalPrice: '₹20,999',
      duration: '3h 20m',
      date: 'Apr 20 - Apr 25',
      image: 'https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg?auto=compress&cs=tinysrgb&w=400',
      savings: '33% OFF'
    }
  ];

  const handleBookNow = (deal: any) => {
    const searchParams = new URLSearchParams({
      from: deal.from,
      to: deal.to,
      departureDate: new Date().toISOString().split('T')[0],
      travelers: '1',
      class: 'economy',
      tripType: 'oneway'
    });
    navigate(`/flights/search?${searchParams.toString()}`);
  };
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Best Flight Deals of the Day
          </h2>
          <p className="text-lg text-gray-600">
            Grab these amazing flight deals before they're gone!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={deal.image}
                  alt={`${deal.from} to ${deal.to}`}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  {deal.savings}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-800">{deal.from}</span>
                    <Plane className="w-4 h-4 text-blue-600" />
                    <span className="font-semibold text-gray-800">{deal.to}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{deal.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{deal.date}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">{deal.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">{deal.originalPrice}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleBookNow(deal)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
                >
                  Search Flights
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlightDeals;