// File: src/components/Navbar.tsx
import { useState, useEffect, type ReactNode } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../Pages/Store/Store';
import { logout } from '../Pages/Store/AuthSlice';
import {
  FaHome,
  FaInfoCircle,
  FaSeedling,
  FaShoppingCart,
  FaEnvelope,
  FaUser,
  FaSignOutAlt,
  FaHeart,
  FaSearch,
  FaBars,
  FaTimes,
  FaPhone,
  FaMapMarkerAlt,
  FaLeaf,
  FaShieldAlt,
  FaTruck
} from 'react-icons/fa';
import { NavLink, useLocation, Link, useNavigate } from 'react-router-dom';

interface NavItem {
  name: string;
  path: string;
  icon: ReactNode;
}

const Navbar = () => {
  const dispatch = useDispatch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Get cart items and auth state from Redux store
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
  };

  const navItems: NavItem[] = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'About', path: '/about', icon: <FaInfoCircle /> },
    { name: 'Products', path: '/products', icon: <FaSeedling /> },
    { name: 'Contact', path: '/contact', icon: <FaEnvelope /> },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setIsMenuOpen(false), [location]);

  return (
    <>
      {/* Premium Top Bar */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white py-2.5 px-4 text-sm border-b border-emerald-700/30">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center group">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mr-2 group-hover:bg-emerald-500/30 transition-colors">
                <FaPhone className="text-emerald-300 text-xs" />
              </div>
              <span className="text-emerald-100 group-hover:text-white transition-colors">+91 98765 43210</span>
            </div>
            <div className="hidden sm:flex items-center group">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mr-2 group-hover:bg-emerald-500/30 transition-colors">
                <FaMapMarkerAlt className="text-emerald-300 text-xs" />
              </div>
              <span className="text-emerald-100 group-hover:text-white transition-colors">Nashik, Maharashtra</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2 group">
              <FaShieldAlt className="text-emerald-400 group-hover:text-emerald-300 transition-colors" />
              <span className="text-emerald-100 group-hover:text-white transition-colors font-medium">100% Organic & Natural</span>
            </div>
            <div className="flex items-center space-x-2 group">
              <FaTruck className="text-emerald-400 group-hover:text-emerald-300 transition-colors" />
              <span className="text-emerald-100 group-hover:text-white transition-colors">Free shipping on ₹500+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar - Premium Glassmorphism Design */}
      <nav
        className={`sticky top-0 w-full z-50 transition-all duration-500 ${scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl shadow-slate-200/50 py-3 border-b border-slate-100'
          : 'bg-white/90 backdrop-blur-lg py-4'
          }`}
        aria-label="Site navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Premium Logo */}
            <NavLink to="/" className="flex items-center group">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>

                <div className="relative flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/30 group-hover:shadow-2xl group-hover:shadow-emerald-500/40 transition-all duration-500 group-hover:scale-105 group-hover:rotate-3">
                    <FaLeaf className="text-white text-2xl transform group-hover:rotate-12 transition-transform duration-500" />
                  </div>
                  <div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-emerald-900 via-emerald-700 to-teal-700 bg-clip-text text-transparent group-hover:from-emerald-600 group-hover:to-teal-600 transition-all duration-300">
                      Anand <span className="text-emerald-600 group-hover:text-teal-600">Agro</span>
                    </span>
                    <p className="text-xs text-emerald-600 font-semibold tracking-wide">Premium Organic</p>
                  </div>
                </div>
              </div>
            </NavLink>

            {/* Desktop Menu - Enhanced */}
            <div className="hidden lg:flex items-center space-x-1" aria-label="Primary">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  aria-label={item.name}
                  className={({ isActive }) =>
                    `group relative flex items-center px-5 py-2.5 rounded-xl text-base font-semibold transition-all duration-300 ${isActive
                      ? 'text-emerald-700 bg-gradient-to-r from-emerald-50 to-teal-50'
                      : 'text-slate-700 hover:text-emerald-600 hover:bg-emerald-50/50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`text-lg mr-2 transform transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                        {item.icon}
                      </span>
                      <span>{item.name}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right Side Actions - Enhanced */}
            <div className="flex items-center space-x-3">
              {/* Premium Search */}
              <div className="hidden md:flex items-center bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl px-5 py-2.5 hover:from-emerald-50 hover:to-teal-50 transition-all duration-300 border border-slate-200 hover:border-emerald-200 focus-within:border-emerald-400 focus-within:shadow-lg focus-within:shadow-emerald-200/50 group">
                <FaSearch className="text-slate-400 group-focus-within:text-emerald-600 mr-3 transition-colors" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
                    }
                  }}
                  aria-label="Search products"
                  className="bg-transparent border-none outline-none text-sm w-40 placeholder:text-slate-400 text-slate-700"
                />
              </div>

              {/* Premium Wishlist */}
              <Link
                to="/wishlist"
                className="hidden md:flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 hover:from-rose-100 hover:to-pink-100 text-rose-500 hover:text-rose-600 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-rose-200/50 border border-rose-100"
                title="Wishlist"
              >
                <FaHeart className="text-lg" />
              </Link>

              {/* User Account - Enhanced */}
              {isAuthenticated ? (
                <div className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl px-4 py-2 border border-slate-200">
                  <span className="text-sm font-medium text-slate-700">Hi, {user?.name}</span>
                  <Link
                    to="/account"
                    className="flex items-center justify-center w-9 h-9 rounded-xl bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 transition-all duration-300 hover:scale-110 border border-slate-200 hover:border-emerald-200"
                    title="Account"
                  >
                    <FaUser className="text-sm" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center w-9 h-9 rounded-xl bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition-all duration-300 hover:scale-110 border border-slate-200 hover:border-rose-200"
                    title="Logout"
                  >
                    <FaSignOutAlt className="text-sm" />
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="px-5 py-2.5 text-slate-700 hover:text-emerald-600 font-semibold transition-all duration-300 rounded-xl hover:bg-emerald-50"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Premium Cart Button */}
              <Link
                to="/cart"
                className="relative group"
                title="Shopping Cart"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white transition-all duration-300 hover:scale-110 shadow-xl shadow-amber-500/40 hover:shadow-2xl hover:shadow-amber-500/50">
                  <FaShoppingCart className="text-lg" />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-pulse shadow-lg shadow-rose-500/50 border-2 border-white">
                      {itemCount > 99 ? '99+' : itemCount}
                    </span>
                  )}
                </div>
              </Link>

              {/* Mobile Menu Button - Enhanced */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 hover:from-emerald-50 hover:to-teal-50 text-slate-700 hover:text-emerald-600 transition-all duration-300 border border-slate-200 hover:border-emerald-200"
                aria-label="Toggle mobile menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu - Enhanced */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-slate-200/50 py-6 mt-4 space-y-6 bg-gradient-to-b from-white to-slate-50/50 rounded-2xl px-4">
              {/* Mobile Search */}
              <div className="flex items-center bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl px-5 py-3 border border-slate-200">
                <FaSearch className="text-slate-400 mr-3" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
                      setIsMenuOpen(false);
                    }
                  }}
                  aria-label="Search products"
                  className="bg-transparent border-none outline-none text-sm flex-1 text-slate-700"
                />
              </div>

              {/* Mobile Navigation */}
              <div className="grid grid-cols-2 gap-3" aria-label="Mobile primary">
                {navItems.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex flex-col items-center py-4 rounded-2xl text-base font-semibold transition-all duration-300 border-2 ${isActive
                        ? 'text-emerald-700 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 shadow-lg shadow-emerald-200/50'
                        : 'text-slate-700 hover:text-emerald-600 bg-white hover:bg-emerald-50 border-slate-200 hover:border-emerald-200'
                      }`
                    }
                    aria-label={item.name}
                  >
                    <span className="text-2xl mb-2">{item.icon}</span>
                    <span className="text-sm font-bold">{item.name}</span>
                  </NavLink>
                ))}
              </div>

              {/* Mobile Actions */}
              <div className="pt-4 border-t border-slate-200/50">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-slate-700 px-4 py-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                      Welcome, {user?.name}!
                    </div>
                    <Link
                      to="/account"
                      className="flex items-center py-3 px-4 rounded-xl text-slate-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 border border-slate-200 hover:border-emerald-200 font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <FaUser className="mr-3 text-lg" />
                      My Account
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center py-3 px-4 rounded-xl text-slate-700 hover:text-rose-600 hover:bg-rose-50 transition-all duration-300 w-full text-left border border-slate-200 hover:border-rose-200 font-medium"
                    >
                      <FaSignOutAlt className="mr-3 text-lg" />
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link
                      to="/login"
                      className="flex items-center justify-center py-3 px-4 rounded-xl text-slate-700 hover:text-emerald-600 bg-white hover:bg-emerald-50 transition-all duration-300 border border-slate-200 hover:border-emerald-200 font-semibold"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      className="flex items-center justify-center py-3 px-4 rounded-xl text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg shadow-emerald-500/30 font-semibold"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
