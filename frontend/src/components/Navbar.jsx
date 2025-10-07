import React, { useState } from 'react'
import logo from '../images/logo.png'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { LogOut, ShoppingCart, User, Home, Package, Settings, Menu, X, Store } from 'lucide-react'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo with Enhanced Design */}
          <Link to="/" className="flex items-center space-x-3 flex-shrink-0 group" onClick={closeMobileMenu}>
            <img src={logo} className='w-24 h-15 ml-4'/>
          </Link>
          
          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 group"
            >
              <Home className="h-4 w-4 sty group-hover:scale-110 transition-transform duration-200" />
              <span>Home</span>
            </Link>
            <Link 
              to="/products" 
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 group"
            >
              <Package className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
              <span>Products</span>
            </Link>
            {user && (
              <>
                <Link 
                  to="/cart" 
                  className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium relative px-3 py-2 rounded-lg hover:bg-blue-50 group"
                >
                  <ShoppingCart className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                  <span>Cart</span>
                  {cart.items.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-bounce shadow-lg">
                      {cart.items.length}
                    </span>
                  )}
                </Link>
                <Link 
                  to="/orders" 
                  className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 group"
                >
                  <Package className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                  <span>Orders</span>
                </Link>
                {user.role === 'admin' && (
                  <Link 
                    to="/dashboard" 
                    className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 group"
                  >
                    <Settings className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                    <span>Dashboard</span>
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Desktop Auth Section */}
          <div className="hidden lg:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                {/* User Welcome Card */}
                <div className="flex items-center space-x-3 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-xl border border-blue-100 shadow-sm">
                  <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-700 font-semibold">Welcome back!</span>
                    <span className="text-xs text-gray-500">{user.name}</span>
                  </div>
                </div>
                
                {/* Enhanced Logout Button */}
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-5 py-2.5 rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 group"
                >
                  <LogOut className="h-4 w-4 group-hover:rotate-12 transition-transform duration-200" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  to="/login" 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-blue-50"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-3">
            {user && (
              <Link 
                to="/cart" 
                className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 rounded-lg hover:bg-blue-50"
                onClick={closeMobileMenu}
              >
                <ShoppingCart className="h-5 w-5" />
                {cart.items.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold animate-pulse">
                    {cart.items.length}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 active:scale-95"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 rotate-90 transition-transform duration-200" />
              ) : (
                <Menu className="h-6 w-6 transition-transform duration-200" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="py-4 space-y-2 border-t border-gray-200 bg-gradient-to-b from-gray-50 to-white rounded-b-lg">
            <Link 
              to="/" 
              className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 mx-2 group"
              onClick={closeMobileMenu}
            >
              <Home className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
              <span>Home</span>
            </Link>
            <Link 
              to="/products" 
              className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 mx-2 group"
              onClick={closeMobileMenu}
            >
              <Package className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
              <span>Products</span>
            </Link>
            {user && (
              <>
                <Link 
                  to="/cart" 
                  className="flex items-center justify-between text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 mx-2 group"
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                    <span>Cart</span>
                  </div>
                  {cart.items.length > 0 && (
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold shadow-lg">
                      {cart.items.length}
                    </span>
                  )}
                </Link>
                <Link 
                  to="/orders" 
                  className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 mx-2 group"
                  onClick={closeMobileMenu}
                >
                  <Package className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                  <span>Orders</span>
                </Link>
                {user.role === 'admin' && (
                  <Link 
                    to="/dashboard" 
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 mx-2 group"
                    onClick={closeMobileMenu}
                  >
                    <Settings className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                    <span>Dashboard</span>
                  </Link>
                )}
                
                {/* Mobile User Section */}
                <div className="border-t border-gray-200 pt-4 mt-4 mx-2">
                  <div className="flex items-center space-x-3 bg-gradient-to-r from-blue-50 to-indigo-50 py-3 px-4 rounded-lg border border-blue-100 mb-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-700">Welcome back!</span>
                      <span className="text-xs text-gray-500">{user.name}</span>
                    </div>
                  </div>
                  
                  {/* Mobile Logout Button */}
                  <button 
                    onClick={handleLogout}
                    className="flex items-center justify-center space-x-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-3 rounded-lg transition-all duration-200 font-medium w-full shadow-lg active:scale-95 group"
                  >
                    <LogOut className="h-5 w-5 group-hover:rotate-12 transition-transform duration-200" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            )}
            {!user && (
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-3 mx-2">
                <Link 
                  to="/login" 
                  className="block text-center text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 py-3 px-4 rounded-lg hover:bg-blue-50"
                  onClick={closeMobileMenu}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="block text-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg active:scale-95"
                  onClick={closeMobileMenu}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar