// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { 
  FaTag, 
  FaHome, 
  FaTshirt, 
  FaUtensils, 
  FaPills, 
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaUser,
  FaUserPlus,
  FaSignOutAlt,
  FaCog,
  FaInfoCircle
} from "react-icons/fa";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Check if user is logged in (for demo, you can use localStorage or context)
  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = localStorage.getItem('salo_logged_in') === 'true';
      setIsLoggedIn(loggedIn);
    };

    checkLoginStatus();

    // Listen for storage changes (e.g., login in another tab)
    window.addEventListener('storage', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('salo_logged_in');
    setIsLoggedIn(false);
    setIsProfileDropdownOpen(false);
    navigate('/');
  };

  const handleLogin = () => {
    setIsProfileDropdownOpen(false);
    navigate('/login');
  };

  const handleSignup = () => {
    setIsProfileDropdownOpen(false);
    navigate('/signup');
  };

  const navLinks = [
    { to: "/", label: "Home", icon: <FaHome size={18} /> },
    { to: "/segment/clothing", label: "Clothing", icon: <FaTshirt size={18} /> },
    { to: "/segment/restaurants", label: "Restaurants", icon: <FaUtensils size={18} /> },
    { to: "/segment/pharmacies", label: "Pharmacies", icon: <FaPills size={18} /> },
    { to: "/segment/supermarkets", label: "Supermarkets", icon: <FaShoppingCart size={18} /> },
    { to: "/about", label: "About Us", icon: <FaInfoCircle size={18} /> },
  ];

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg">
              <FaTag size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-lg sm:text-xl text-orange-600 leading-tight">
                SALO
              </div>
              <div className="text-xs text-gray-500 leading-tight">
                Never miss a discount
              </div>
            </div>
            <div className="sm:hidden font-bold text-lg text-orange-600">
              SALO
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors duration-200"
              >
                <span className="text-orange-600">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Profile/Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white shadow-md">
                    <FaUser size={18} />
                  </div>
                </button>

                {/* Profile Dropdown */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border-2 border-orange-100 overflow-hidden">
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors duration-200 border-b border-gray-100"
                    >
                      <FaUser className="text-orange-600" size={18} />
                      <span className="text-gray-700 font-medium">Account Details</span>
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors duration-200 border-b border-gray-100"
                    >
                      <FaCog className="text-orange-600" size={18} />
                      <span className="text-gray-700 font-medium">Settings</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 text-red-600 transition-colors duration-200"
                    >
                      <FaSignOutAlt size={18} />
                      <span className="font-medium">Log out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-orange-600 border-2 border-orange-600 rounded-lg hover:bg-orange-50 transition-colors duration-200"
                >
                  <FaUser size={16} />
                  Account
                </button>

                {/* Auth Dropdown */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border-2 border-orange-100 overflow-hidden">
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors duration-200 border-b border-gray-100"
                    >
                      <FaUser className="text-orange-600" size={18} />
                      <span className="text-gray-700 font-medium">Account Details</span>
                    </Link>
                    <button
                      onClick={handleLogin}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors duration-200 border-b border-gray-100"
                    >
                      <FaUser className="text-orange-600" size={18} />
                      <span className="text-gray-700 font-medium">Log in</span>
                    </button>
                    <button
                      onClick={handleSignup}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors duration-200"
                    >
                      <FaUserPlus className="text-orange-600" size={18} />
                      <span className="text-gray-700 font-medium">Sign up</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg text-orange-600 hover:bg-orange-50 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 transition-all duration-300 ease-in-out">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors duration-200"
                >
                  <span className="text-orange-600">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
              
              <div className="pt-4 mt-4 border-t border-gray-200 flex flex-col gap-2">
                <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-medium text-orange-600 border-2 border-orange-600 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                    <FaUser size={18} />
                    Account Details
                  </button>
                </Link>
                {isLoggedIn ? (
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-medium text-red-600 border-2 border-red-600 rounded-lg hover:bg-red-50 transition-colors duration-200"
                  >
                    <FaSignOutAlt size={18} />
                    Log out
                  </button>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-medium text-orange-600 border-2 border-orange-600 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                        <FaUser size={18} />
                        Log in
                      </button>
                    </Link>
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                      <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors duration-200 shadow-md">
                        <FaUserPlus size={18} />
                        Sign up
                      </button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
