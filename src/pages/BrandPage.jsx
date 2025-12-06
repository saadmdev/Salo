// src/pages/BrandPage.jsx
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { brandLogos, brandDescriptions, brandOffers } from "../data/segments";
import { FaArrowLeft, FaTag, FaQrcode, FaCopy, FaCheck } from "react-icons/fa";

export default function BrandPage() {
  const { segmentId, brandName } = useParams();
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [codeInput, setCodeInput] = useState("");
  const [copied, setCopied] = useState(false);

  const decodedBrandName = decodeURIComponent(brandName);
  const logo = brandLogos[decodedBrandName] || "https://via.placeholder.com/150";
  const description = brandDescriptions[decodedBrandName] || "Quality products and services.";
  const offers = brandOffers[decodedBrandName] || [];

  const handleOfferClick = (offer) => {
    setSelectedOffer(offer);
    setCodeInput(offer.code);
    setCopied(false);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedOffer.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQRScan = () => {
    // Simulate QR code scanning
    alert("QR Code scanner would open here. This is a demo feature.");
  };

  const closeModal = () => {
    setSelectedOffer(null);
    setCodeInput("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back Button */}
        <Link
          to={`/segment/${segmentId}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-6 transition-colors duration-200"
        >
          <FaArrowLeft />
          <span className="font-medium">Back to {segmentId}</span>
        </Link>

        {/* Brand Header */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="bg-orange-50 rounded-xl p-6 w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center flex-shrink-0">
              <img
                src={logo}
                alt={`${decodedBrandName} logo`}
                className="max-w-full max-h-full object-contain"
                loading="lazy"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/150?text=" + decodedBrandName;
                }}
              />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                {decodedBrandName}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </div>

        {/* Offers Section */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <FaTag className="text-orange-600" />
            Available Offers
          </h2>

          {offers.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-8 text-center">
              <p className="text-gray-600 text-lg">No offers available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  onClick={() => handleOfferClick(offer)}
                  className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 hover:border-orange-400 p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-orange-100 rounded-lg px-3 py-1">
                      <span className="text-orange-600 font-bold text-sm">OFFER</span>
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4">
                    {offer.description}
                  </p>
                  <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm">
                    <span>Get Code</span>
                    <FaArrowLeft className="rotate-180" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Offer Modal */}
      {selectedOffer && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content */}
            <div className="mb-6">
              <div className="bg-orange-100 rounded-lg px-3 py-1 inline-block mb-4">
                <span className="text-orange-600 font-bold text-sm">EXCLUSIVE OFFER</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                {selectedOffer.title}
              </h3>
              <p className="text-gray-600 mb-6">{selectedOffer.description}</p>
            </div>

            {/* Code Input Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 outline-none font-mono text-lg"
                  readOnly
                />
                <button
                  onClick={handleCopyCode}
                  className="px-4 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl transition-colors duration-200 flex items-center gap-2"
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                </button>
              </div>
              {copied && (
                <p className="text-green-600 text-sm mt-2">Code copied to clipboard!</p>
              )}
            </div>

            {/* QR Code Scanner Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Scan QR Code
              </label>
              <button
                onClick={handleQRScan}
                className="w-full flex items-center justify-center gap-3 px-4 py-4 border-2 border-orange-300 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 font-semibold transition-all duration-200"
              >
                <FaQrcode size={24} />
                <span>Open Camera to Scan QR Code</span>
              </button>
            </div>

            {/* Instructions */}
            <div className="bg-orange-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-700">
                <strong className="text-orange-600">How to use:</strong> Copy the discount code or scan the QR code at the store checkout to avail this offer.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={closeModal}
                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors duration-200"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleCopyCode();
                  closeModal();
                }}
                className="flex-1 px-4 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-colors duration-200"
              >
                Use Code
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

