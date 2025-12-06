// src/pages/SegmentPage.jsx
import { useParams, Link } from "react-router-dom";
import { segments, brandLogos, brandDescriptions } from "../data/segments";
import { FaArrowRight, FaTshirt, FaUtensils, FaPills, FaShoppingCart } from "react-icons/fa";

export default function SegmentPage() {
  const { segmentId } = useParams();

  const segment = segments.find((s) => s.id === segmentId);

  const categoryIcons = {
    clothing: <FaTshirt size={24} className="text-orange-600" />,
    restaurants: <FaUtensils size={24} className="text-orange-600" />,
    pharmacies: <FaPills size={24} className="text-orange-600" />,
    supermarkets: <FaShoppingCart size={24} className="text-orange-600" />,
  };

  if (!segment) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Segment not found</h2>
          <p className="text-gray-600 mb-6">
            The discount segment you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-colors duration-200"
          >
            Go back home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-3 mb-4">
            {categoryIcons[segmentId]}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              {segment.name}
            </h1>
          </div>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl">
            Browse partner brands in this category. Click on any brand to view exclusive discounts and offers.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {segment.brands.map((brandName) => {
            const logo = brandLogos[brandName] || "https://via.placeholder.com/150";
            const description = brandDescriptions[brandName] || "Quality products and services.";

            return (
              <Link
                key={brandName}
                to={`/segment/${segmentId}/brand/${encodeURIComponent(brandName)}`}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl border-2 border-orange-100 hover:border-orange-300 transition-all duration-300 overflow-hidden h-full flex flex-col hover:scale-105">
                  {/* Brand Logo */}
                  <div className="bg-orange-50 p-6 flex items-center justify-center h-40">
                    <img
                      src={logo}
                      alt={`${brandName} logo`}
                      className="max-w-full max-h-24 object-contain"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/150?text=" + brandName;
                      }}
                    />
                  </div>

                  {/* Brand Info */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-200">
                      {brandName}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-4 flex-1 line-clamp-3">
                      {description}
                    </p>
                    <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm sm:text-base mt-auto">
                      <span>View Offers</span>
                      <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
