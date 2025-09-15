import React from 'react';
import { Users, Star, Globe, Award } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    {
      icon: Users,
      number: '3000+',
      label: 'Happy Clients'
    },
    {
      icon: Star,
      number: '4.8/5',
      label: 'Customer Rating'
    },
    {
      icon: Globe,
      number: '50+',
      label: 'Countries Covered'
    },
    {
      icon: Award,
      number: '10+',
      label: 'Years Experience'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Stats */}
          <div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-800 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right side - Story */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              About <span className="text-blue-600">Hot Deals</span><span className="text-orange-500">Trip</span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                HotDealsTrip is your trusted travel companion, dedicated to making your dream 
                vacations a reality. With over a decade of experience in the travel industry, 
                we have helped thousands of travelers explore the world with confidence and comfort.
              </p>
              <p>
                Our mission is to provide exceptional travel services at unbeatable prices. 
                We believe that everyone deserves to experience the joy of travel, which is why 
                we work tirelessly to negotiate the best deals with airlines, hotels, and 
                travel service providers.
              </p>
              <p>
                From flight bookings to complete holiday packages, our expert team ensures 
                that every aspect of your journey is meticulously planned and executed. 
                We take pride in our personalized service and commitment to customer satisfaction.
              </p>
            </div>
            
            <div className="mt-8">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;