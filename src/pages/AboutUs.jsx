// src/pages/AboutUs.jsx
import { Link } from "react-router-dom";
import { 
  FaTag, 
  FaBullseye, 
  FaEye, 
  FaRocket, 
  FaUsers, 
  FaHandshake, 
  FaChartLine,
  FaHeart,
  FaAward
} from "react-icons/fa";

export default function AboutUs() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/20 backdrop-blur-sm mb-6">
            <FaTag size={40} className="sm:w-12 sm:h-12" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6">
            About SALO
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-orange-50 max-w-3xl mx-auto">
            Your smart savings companion. We're making discounts accessible to everyone across Pakistan.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* How We Started */}
        <section className="mb-16 sm:mb-20">
          <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <FaRocket className="text-orange-600" size={24} />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                How We Started
              </h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                SALO was born from a simple observation: finding the best discounts and deals in Pakistan was 
                time-consuming and frustrating. People were missing out on savings simply because they didn't 
                know where to look.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                In 2023, our founders recognized this gap and set out to create a platform that would make 
                savings effortless. What started as a small project to help friends and family save money 
                quickly grew into a mission to help thousands of people across Pakistan.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Today, SALO partners with hundreds of brands across clothing, restaurants, pharmacies, and 
                supermarkets to bring you exclusive discounts and never-before-seen deals. We're proud to 
                have helped our community save millions of rupees while making shopping more affordable and 
                enjoyable.
              </p>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Goal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {/* Mission */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-xl bg-orange-100 flex items-center justify-center mb-6">
              <FaBullseye className="text-orange-600" size={32} />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To democratize savings by making exclusive discounts and deals easily accessible to everyone 
              in Pakistan, helping people save money on everyday purchases without the hassle.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-xl bg-orange-100 flex items-center justify-center mb-6">
              <FaEye className="text-orange-600" size={32} />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To become Pakistan's leading savings platform, where every citizen can easily find and access 
              the best deals, creating a culture of smart spending and financial well-being.
            </p>
          </div>

          {/* Goal */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-xl bg-orange-100 flex items-center justify-center mb-6">
              <FaChartLine className="text-orange-600" size={32} />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Our Goal</h3>
            <p className="text-gray-700 leading-relaxed">
              To help millions of Pakistanis save money by connecting them with exclusive discounts from 
              trusted brands, making quality products and services more affordable for everyone.
            </p>
          </div>
        </div>

        {/* What We Do */}
        <section className="mb-16 sm:mb-20">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What We Do
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              SALO is your one-stop destination for finding the best discounts and deals across Pakistan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <FaTag className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Exclusive Discounts</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We partner with top brands to bring you exclusive discounts that you won't find anywhere else. 
                    From clothing to restaurants, pharmacies to supermarkets, we've got you covered.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <FaUsers className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">User-Friendly Platform</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Our platform is designed to be simple and intuitive. Find deals quickly, save discount codes 
                    easily, and never miss an opportunity to save money.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <FaHandshake className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted Partnerships</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We work only with verified and trusted brands. Every discount on SALO is authentic and 
                    verified, so you can shop with confidence.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <FaHeart className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Community First</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We're built by the community, for the community. Your feedback shapes our platform, and 
                    your savings are our success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16 sm:mb-20">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { title: "Transparency", description: "Honest and clear communication with our users" },
              { title: "Innovation", description: "Constantly improving to serve you better" },
              { title: "Integrity", description: "Ethical practices in everything we do" },
              { title: "Excellence", description: "Striving for the best user experience" },
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-lg border-2 border-orange-100 p-5 sm:p-6 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mx-auto mb-4">
                  <FaAward className="text-orange-600" size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl shadow-xl p-8 sm:p-12 text-center text-white">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Join the SALO Community
          </h2>
          <p className="text-lg sm:text-xl text-orange-50 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Start saving money today and never miss a discount again. Join thousands of happy users who are 
            already saving with SALO.
          </p>
          <Link to="/signup">
            <button className="px-8 py-4 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-colors duration-200 shadow-lg hover:shadow-xl text-lg">
              Get Started Now
            </button>
          </Link>
        </section>
      </div>
    </main>
  );
}

