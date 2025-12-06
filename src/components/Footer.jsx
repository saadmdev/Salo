import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaTag,
  FaTshirt,
  FaUtensils,
  FaPills,
  FaShoppingCart,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaFacebook size={20} />, href: "#", label: "Facebook" },
    { icon: <FaInstagram size={20} />, href: "#", label: "Instagram" },
    { icon: <FaTwitter size={20} />, href: "#", label: "Twitter" },
    { icon: <FaLinkedin size={20} />, href: "#", label: "LinkedIn" },
  ];

  const quickLinks = [
    { to: "/", label: "Home", icon: null },
    { to: "/profile", label: "Account Details", icon: null },
    { to: "/about", label: "About Us", icon: null },
    { to: "/segment/clothing", label: "Clothing", icon: <FaTshirt size={16} /> },
    { to: "/segment/restaurants", label: "Restaurants", icon: <FaUtensils size={16} /> },
    { to: "/segment/pharmacies", label: "Pharmacies", icon: <FaPills size={16} /> },
    { to: "/segment/supermarkets", label: "Supermarkets", icon: <FaShoppingCart size={16} /> },
  ];

  return (
    <footer className="bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white shadow-lg group-hover:bg-white/30 transition-all duration-300">
                <FaTag size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">SALO</h2>
                <p className="text-xs text-orange-100">Never miss a discount</p>
              </div>
            </Link>
            <p className="text-sm text-orange-50 mb-6 leading-relaxed">
              Your smart savings companion. Get exclusive discounts and never overspend again.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all duration-300 shadow-md"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 sm:mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.to}
                    className="flex items-center gap-2 text-sm sm:text-base text-orange-50 hover:text-white transition-colors duration-200 group"
                  >
                    {link.icon && <span className="text-orange-300 group-hover:text-orange-200 transition-colors">{link.icon}</span>}
                    <span className="hover:underline">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 sm:mb-6 text-white">Contact Us</h3>
            <div className="space-y-4">
              <a
                href="tel:+921234567890"
                className="flex items-center gap-3 text-sm sm:text-base text-orange-50 hover:text-white transition-colors duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all duration-300">
                  <FaPhone size={18} />
                </div>
                <span className="hover:underline">+92-123-4567890</span>
              </a>
              <a
                href="mailto:support@salo.pk"
                className="flex items-center gap-3 text-sm sm:text-base text-orange-50 hover:text-white transition-colors duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all duration-300">
                  <FaEnvelope size={18} />
                </div>
                <span className="hover:underline break-all">support@salo.pk</span>
              </a>
            </div>
          </div>

          {/* Newsletter/Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 sm:mb-6 text-white">Stay Updated</h3>
            <p className="text-sm text-orange-50 mb-4 leading-relaxed">
              Subscribe to get the latest deals and exclusive offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-orange-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 text-sm"
              />
              <button className="px-4 py-2 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors duration-200 text-sm whitespace-nowrap shadow-md hover:shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-orange-50">
            <p className="text-center sm:text-left">
              © {currentYear} SALO. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link to="#" className="hover:text-white transition-colors duration-200 hover:underline">
                Privacy Policy
              </Link>
              <Link to="#" className="hover:text-white transition-colors duration-200 hover:underline">
                Terms of Service
              </Link>
              <Link to="#" className="hover:text-white transition-colors duration-200 hover:underline">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
