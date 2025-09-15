import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Mail, User, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();


  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-800 text-white text-sm py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <div className="flex flex-wrap items-center space-x-4 text-xs md:text-sm">
              <Link to="/about" className="hover:text-blue-300 transition-colors">About Us</Link>
              <a href="#" className="hover:text-blue-300 transition-colors">Blogs</a>
              <a href="#" className="hover:text-blue-300 transition-colors">My Account</a>
              <div className="flex items-center space-x-1">
                <Phone className="w-3 h-3" />
                <span>Call Us: +91 9876543210</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail className="w-3 h-3" />
                <span>info@hotdealstrip.com</span>
              </div>
              <Link to="/contact" className="hover:text-blue-300 transition-colors">Contact Us</Link>
            </div>
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span className="text-xs">Welcome, {user.name}</span>
                </div>
                <button 
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs transition-colors flex items-center space-x-1"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-xs transition-colors"
                >
                  Login
                </button>
                <button 
                  onClick={() => navigate('/register')}
                  className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-xs transition-colors"
                >
                  Create Account
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-blue-600">
                Hot<span className="text-orange-500">Deals</span>Trip
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Flights</Link>
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Hotels</Link>
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Bus</Link>
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Travel Insurance</Link>
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Package</Link>
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Visa</Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 hover:text-blue-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Flights</Link>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Hotels</Link>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Bus</Link>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Travel Insurance</Link>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Package</Link>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Visa</Link>
              </nav>
            </div>
          )}
        </div>
      </header>

    </>
  );
};

export default Header;