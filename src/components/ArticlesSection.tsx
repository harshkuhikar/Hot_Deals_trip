import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, User, ArrowRight } from 'lucide-react';

const ArticlesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const articles = [
    {
      id: 1,
      title: 'Enchanted European Getaways: 10 Must-Visit Destinations',
      excerpt: 'Discover the magic of Europe with these breathtaking destinations that offer culture, history, and unforgettable experiences.',
      image: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: 'Sarah Johnson',
      date: 'Jan 15, 2025',
      category: 'Europe'
    },
    {
      id: 2,
      title: 'Goa Beyond Beaches: Hidden Gems and Local Experiences',
      excerpt: 'Explore the authentic side of Goa with hidden beaches, local markets, and cultural experiences off the beaten path.',
      image: 'https://images.pexels.com/photos/1586298/pexels-photo-1586298.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: 'Rahul Mehta',
      date: 'Jan 12, 2025',
      category: 'India'
    },
    {
      id: 3,
      title: 'Bangkok Street Food Guide: A Culinary Adventure',
      excerpt: 'Navigate the vibrant street food scene of Bangkok with insider tips on the best local eats and hidden food markets.',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: 'Lisa Wong',
      date: 'Jan 10, 2025',
      category: 'Thailand'
    },
    {
      id: 4,
      title: 'Dubai Travel Guide: Luxury Meets Adventure',
      excerpt: 'Experience the perfect blend of modern luxury and traditional culture in Dubai with our comprehensive travel guide.',
      image: 'https://images.pexels.com/photos/162031/dubai-tower-arab-khalifa-162031.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: 'Ahmed Hassan',
      date: 'Jan 8, 2025',
      category: 'UAE'
    },
    {
      id: 5,
      title: 'Singapore in 3 Days: Perfect Itinerary for First-Time Visitors',
      excerpt: 'Make the most of your Singapore visit with this carefully planned 3-day itinerary covering all major attractions.',
      image: 'https://images.pexels.com/photos/2227832/pexels-photo-2227832.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: 'Michelle Tan',
      date: 'Jan 5, 2025',
      category: 'Singapore'
    }
  ];

  const itemsPerPage = 3;
  const maxSlide = Math.ceil(articles.length / itemsPerPage) - 1;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev < maxSlide ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : maxSlide));
  };

  const visibleArticles = articles.slice(
    currentSlide * itemsPerPage,
    (currentSlide + 1) * itemsPerPage
  );

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Current Articles
          </h2>
          <p className="text-lg text-gray-600">
            Stay updated with the latest travel guides, tips, and destination insights
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
              >
                <div className="relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {article.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors inline-flex items-center justify-center space-x-2">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-50 text-gray-800 p-2 rounded-full shadow-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-50 text-gray-800 p-2 rounded-full shadow-lg transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {[...Array(maxSlide + 1)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;