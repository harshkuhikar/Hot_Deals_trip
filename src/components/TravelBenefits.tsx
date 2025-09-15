import React from 'react';
import { UserCheck, DollarSign, Headphones, Shield } from 'lucide-react';

const TravelBenefits = () => {
  const benefits = [
    {
      icon: UserCheck,
      title: 'Expert Guidance',
      description: 'Professional travel consultants to help plan your perfect trip with personalized recommendations.'
    },
    {
      icon: DollarSign,
      title: 'Best Price Guarantee',
      description: 'We guarantee the lowest prices or we will match any competitor\'s price for the same service.'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support available to assist you before, during, and after your trip.'
    },
    {
      icon: Shield,
      title: 'Trusted Travel Experts',
      description: 'Licensed travel agency with years of experience and thousands of satisfied customers worldwide.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Effortless & Enjoyable Travel
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience seamless travel planning with our comprehensive services designed to make your journey unforgettable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TravelBenefits;