// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { segments } from "../data/segments";
import { 
  FaTshirt, 
  FaUtensils, 
  FaPills, 
  FaShoppingCart, 
  FaStar, 
  FaArrowRight,
  FaUsers,
  FaMoneyBillWave,
  FaStore,
  FaGift,
  FaCoins,
  FaClock,
  FaTrophy
} from "react-icons/fa";

export default function Home() {
  const categoryIcons = {
    clothing: <FaTshirt size={40} />,
    restaurants: <FaUtensils size={40} />,
    pharmacies: <FaPills size={40} />,
    supermarkets: <FaShoppingCart size={40} />,
  };

  return (
    <div className="w-full bg-white">
      {/* 1️⃣ Hero Section */}
      <section className="flex flex-col lg:flex-row justify-between items-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 max-w-7xl mx-auto min-h-[75vh] gap-8 lg:gap-12">
        <div className="w-full lg:w-auto text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-gray-900 leading-tight">
            Change The Way You{" "}
            <span className="text-orange-600">Save Money.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            We're making savings easy for everyone. Get exclusive discounts across Pakistan with SALO.
          </p>
          <Link to="/signup" className="inline-block">
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Get Started
            </button>
          </Link>
        </div>

        <div className="w-full lg:w-auto flex justify-center">
          <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl">
            <img
              src="https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?w=800&q=80"
              alt="Savings"
              className="w-full h-auto rounded-3xl shadow-2xl object-cover aspect-square sm:aspect-auto"
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        </div>
      </section>

      {/* 2️⃣ Numbers We're Proud Of */}
      <section className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          Numbers We're Proud Of
        </h2>
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 sm:mb-12 text-orange-50">
          Over the years, SALO has helped thousands of people save money on everyday purchases.  
          Here's how we're making an impact!
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {[
            { value: "500k+", label: "Active Users", icon: <FaUsers size={40} className="sm:w-12 sm:h-12" /> },
            { value: "Rs10M+", label: "Money Saved", icon: <FaMoneyBillWave size={40} className="sm:w-12 sm:h-12" /> },
            { value: "100+", label: "Brands", icon: <FaStore size={40} className="sm:w-12 sm:h-12" /> },
            { value: "10k+", label: "Discounts Claimed", icon: <FaGift size={40} className="sm:w-12 sm:h-12" /> },
          ].map((item, idx) => (
            <div
              key={idx}
              className="w-full sm:w-[200px] bg-white/20 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl hover:scale-105 hover:bg-white/30 transition-all duration-300 border border-white/20"
            >
              <div className="flex justify-center mb-2 text-white">{item.icon}</div>
              <div className="text-2xl sm:text-3xl font-bold mb-1">{item.value}</div>
              <p className="text-sm sm:text-base text-orange-50 font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3️⃣ Categories – Full-width sections */}
      <section className="w-full my-8 sm:my-12 lg:my-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4 sm:mb-6 lg:mb-12 text-gray-900">
          Explore Our Categories
        </h2>

        <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
          {[
            {
              id: "clothing",
              title: "Clothing & Accessories",
              icon: <FaTshirt size={50} className="text-orange-600" />,
              description: "Discover amazing discounts on your favorite fashion brands and accessories.",
              color: "bg-orange-50 border-orange-200",
            },
            {
              id: "restaurants",
              title: "Restaurants & Cafes",
              icon: <FaUtensils size={50} className="text-orange-600" />,
              description: "Save money every time you dine at popular restaurants and cafes.",
              color: "bg-orange-50 border-orange-200",
            },
            {
              id: "pharmacies",
              title: "Pharmacies",
              icon: <FaPills size={50} className="text-orange-600" />,
              description: "Get exclusive savings on health products and medicines.",
              color: "bg-orange-50 border-orange-200",
            },
            {
              id: "supermarkets",
              title: "Supermarkets",
              icon: <FaShoppingCart size={50} className="text-orange-600" />,
              description: "Get great deals and lower prices on groceries and daily essentials.",
              color: "bg-orange-50 border-orange-200",
            },
          ].map((category) => (
            <Link key={category.id} to={`/segment/${category.id}`} className="block no-underline group">
              <div className={`${category.color} border-2 p-6 sm:p-8 lg:p-12 flex flex-col sm:flex-row items-center justify-between rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 gap-4 sm:gap-6`}>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 w-full sm:w-auto">
                  <div className="bg-white p-4 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      {category.title}
                    </h3>
                    <p className="max-w-2xl text-sm sm:text-base text-gray-600">
                      {category.description}
                    </p>
                  </div>
                </div>

                <button className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-orange-600 hover:bg-orange-700 border-none rounded-xl text-white cursor-pointer font-semibold text-sm sm:text-base transition-all duration-300 whitespace-nowrap w-full sm:w-auto shadow-md hover:shadow-lg group-hover:gap-3">
                  Explore Offers <FaArrowRight />
                </button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4️⃣ Top Brands – Redesigned */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-900">
          Top Brands On SALO
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {[
            {
              brand: "Outfitters",
              image: "https://vectorseek.com/wp-content/uploads/2023/04/Outfitters-Logo-Vector.jpg",
              description: "Leading fashion brand with exclusive seasonal discounts.",
              color: "bg-white border-orange-200",
            },
            {
              brand: "KFC",
              image: "https://upload.wikimedia.org/wikipedia/sco/thumb/b/bf/KFC_logo.svg/1200px-KFC_logo.svg.png",
              description: "Most-loved restaurant offering amazing dine-in deals.",
              color: "bg-white border-orange-200",
            },
            {
              brand: "D-Watson",
              image: "https://www.dwatson.com.pk/images/logo.png",
              description: "Popular pharmacy chain with medical & wellness discounts.",
              color: "bg-white border-orange-200",
            },
            {
              brand: "Imtiaz",
              image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/49af42103823967.5f55ea2106caa.jpg",
              description: "Top supermarket offering savings on essentials & groceries.",
              color: "bg-white border-orange-200",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`${item.color} border-2 rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-all duration-300`}
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 mb-4 sm:mb-6 flex items-center justify-center bg-white rounded-xl p-3 shadow-sm">
                <img
                  src={item.image}
                  alt={`${item.brand} logo`}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-900">
                {item.brand}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base max-w-sm mb-4 sm:mb-6">
                {item.description}
              </p>
              <button className="flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-3 bg-orange-600 hover:bg-orange-700 text-white border-none rounded-lg cursor-pointer transition-all duration-300 text-sm sm:text-base shadow-md hover:shadow-lg">
                View Offers <FaArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5️⃣ Why Choose SALO – Enhanced */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-orange-50 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-gray-900">
          Why Choose <span className="text-orange-600">SALO?</span>
        </h2>

        <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-8 sm:mb-12 text-gray-600 leading-relaxed">
          SALO is your smart savings companion. Whether you're dining out, shopping for clothes, 
          buying groceries, or managing medical expenses — we find the <strong className="text-orange-600">best discounts for you</strong>, 
          so you never overspend again.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mb-8 sm:mb-12">
          {[
            {
              icon: <FaCoins size={48} className="text-orange-600 sm:w-16 sm:h-16" />,
              title: "Save More",
              text: "Exclusive deals to help you save thousands every month.",
            },
            {
              icon: <FaClock size={48} className="text-orange-600 sm:w-16 sm:h-16" />,
              title: "No Hassle",
              text: "Stop searching for discounts – we bring them directly to you.",
            },
            {
              icon: <FaTrophy size={48} className="text-orange-600 sm:w-16 sm:h-16" />,
              title: "Premium Offers",
              text: "Access unique promotions not available anywhere else.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 border border-orange-100"
            >
              <div className="flex justify-center mb-4 sm:mb-6">{item.icon}</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">{item.text}</p>
            </div>
          ))}
        </div>

        <Link to="/signup">
          <button className="flex items-center gap-2 mx-auto px-6 sm:px-8 py-3 sm:py-4 bg-orange-600 hover:bg-orange-700 text-white text-base sm:text-lg border-none rounded-xl cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            Start Saving Now <FaArrowRight />
          </button>
        </Link>
      </section>

      {/* ⭐ Reviews Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4 sm:mb-6 text-gray-900">
          What People Say
        </h2>
        <p className="text-center text-base sm:text-lg max-w-3xl mx-auto mb-8 sm:mb-12 text-gray-600">
          Our users love how SALO helps them save money and discover exclusive discounts.
          Here's what they say about their experience.
        </p>

        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 justify-center max-w-6xl mx-auto">
          {/* Review 1 */}
          <div className="flex-1 min-w-0 bg-orange-50 border-2 border-orange-200 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4 sm:mb-6">
              <img
                src="https://randomuser.me/api/portraits/men/30.jpg"
                alt="Zain"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mr-4 border-2 border-orange-300 shadow-md"
                loading="lazy"
              />
              <div>
                <h3 className="m-0 text-lg sm:text-xl font-bold text-gray-900">Zain</h3>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={16} className="text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              I love how easy it is to find the best discount. The UI is clean and smooth, 
              and I've saved so much on dining and clothing using SALO.
            </p>
          </div>

          {/* Review 2 */}
          <div className="flex-1 min-w-0 bg-orange-50 border-2 border-orange-200 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4 sm:mb-6">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Ayesha"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mr-4 border-2 border-orange-300 shadow-md"
                loading="lazy"
              />
              <div>
                <h3 className="m-0 text-lg sm:text-xl font-bold text-gray-900">Ayesha</h3>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={16} className="text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              SALO made grocery and pharmacy shopping significantly more affordable. 
              It's now part of my weekly shopping routine. Highly recommended!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
