import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';

const HOTELS_DATA = [
  {
    id: 1,
    name: "Royal Azur Hotel Thalassa",
    stars: 5,
    location: "Hammamet - Tunisie",
    offer: "✅ Nouveau // ✨ Luxe // 👶 Enfant -3 ans gratuit",
    price: 206,
    image: "https://www.resabo.com/cr.fwk/images/hotels/Hotel-8905-20230102-095053.jpg",
    discount: 15,
    link: "hotel1"
  },
  {
    id: 2,
    name: "Hotel Royal Jiinene",
    stars: 4,
    location: "Sousse, Tunisie Aéroport",
    offer: "🏖 Vue Mer // 🐟 Demi-pension // 🌅 Sunset Views",
    price: 99,
    image: "https://image.resabooking.com/images/image_panoramique/Marhaba_Palace_2.jpg",
    discount: 10,
    link: "hotel2"
  },
  {
    id: 3,
    name: "Mahdia Beach & Aquapark",
    stars: 4,
    location: "Mahdia, Tunisie Station touristique",
    offer: "⛰ Nature & Spa // 🌲 Vue Forêt // 🔥 Cheminée",
    price: 117,
    image: "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_8.jpg",
    discount: 20,
    link: "hotel3"
  },
  {
    id: 4,
    name: "The Residence Douz",
    stars: 5,
    location: "Douz, Tunisie Palmeraie",
    offer: "🏙 Centre-ville // 📶 WiFi Gratuit // 🍳 Petit-déjeuner inclus",
    price: 312,
    image: "https://image.resabooking.com/images/image_panoramique/Sahara_Douz_2.jpg",
    discount: 5,
    link: "hotel4"
  },
  {
    id: 5,
    name: "Le Petit Palais & Spa",
    stars: 4,
    location: "Djerba, Tunisie Station touristique",
    offer: "🏝 All-Inclusive // 🏊 Piscine Privée 🌴 Spa & Détente",
    price: 102,
    image: "https://image.resabooking.com/images/hotel/petit_palais_&_spa_7.jpg",
    discount: 12,
    link: "hotel5"
  },
  {
    id: 6,
    name: "La Cigale",
    stars: 5,
    location: "Tabarka, Tunisie",
    offer: "🌿 Nature & Relax // 🐎 Activités Équestres // 🌄 Vue Panoramique",
    price: 260,
    image: "https://image.resabooking.com/images/image_panoramique/La_Cigale_2.jpg",
    discount: 8,
    link: "hotel6"
  }
];

const NAV_ITEMS = [
  { path: "/inscrit", label: "Compte", icon: "user" },
  { path: "/", label: "Accueil", icon: "home" },
  { path: "/about", label: "À propos", icon: "info" },
  { path: "/contact", label: "Contact", icon: "mail" }
];

const SOCIAL_MEDIA_ICONS = [
  {
    name: "Twitter",
    path: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"
  },
  {
    name: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
  },
  {
    name: "LinkedIn",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
  }
];

const Icon = ({ type, className = "w-4 h-4" }) => {
  const icons = {
    user: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
    home: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
    info: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    mail: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  };

  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {icons[type]}
    </svg>
  );
};

const HotelCard = ({ hotel }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
    <div className="relative">
      <img 
        src={`${hotel.image}`} 
        alt={hotel.name} 
        className="w-full h-56 object-cover"
      />
      <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
        -{hotel.discount}%
      </div>
    </div>

    <div className="p-6">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800">{hotel.name}</h3>
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, index) => (
            <span key={index}>
              {index < hotel.stars ? '★' : '☆'}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center text-gray-600 text-sm mb-3">
        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
        </svg>
        {hotel.location}
      </div>

      <p className="text-gray-700 text-sm mb-4">{hotel.offer}</p>

      <div className="flex justify-between items-center">
        <div>
          <span className="text-gray-500 text-sm block">À partir de</span>
          <span className="text-xl font-bold text-red-600">
            {hotel.price} <span className="text-base">TND</span>
          </span>
        </div>
        <Link
          to={`/${hotel.link}`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 font-medium"
        >
          Voir l'offre
        </Link>
      </div>
    </div>
  </div>
);

const Header = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => (
  <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        {/* Logo Élégant */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <Link 
            to="/" 
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Chi5a.tn
          </Link>
        </div>

        {/* Navigation Professionnelle */}
        <nav className="hidden md:flex items-center space-x-1 bg-white/80 rounded-2xl px-2 py-1 shadow-sm">
          {NAV_ITEMS.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="group px-5 py-2.5 text-gray-600 hover:text-blue-600 font-medium text-sm transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md flex items-center"
            >
              <span className="mr-2.5">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {item.icon === "user" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />}
                  {item.icon === "home" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />}
                  {item.icon === "info" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                  {item.icon === "mail" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />}
                </svg>
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bouton Mobile Élégant */}
        <button 
          className="md:hidden p-3 rounded-xl bg-white/80 text-gray-600 hover:text-blue-600 hover:bg-white hover:shadow-md transition-all duration-300"
          aria-label="Menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Menu Mobile Professionnel */}
      {isMobileMenuOpen && (
        <nav className="md:hidden py-6 border-t border-gray-200/50 bg-white/95 backdrop-blur-md rounded-2xl mt-2 shadow-xl">
          <div className="space-y-2">
            {NAV_ITEMS.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="flex items-center px-6 py-4 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300 group"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon === "user" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />}
                    {item.icon === "home" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />}
                    {item.icon === "info" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                    {item.icon === "mail" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />}
                  </svg>
                </div>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white py-8 mt-12">
    <div className="container mx-auto px-4 text-center">
      <p className="text-gray-400">
        &copy; {new Date().getFullYear()} Chi5a.tn. Tous droits réservés.
      </p>
      <div className="mt-4 flex justify-center space-x-6">
        {SOCIAL_MEDIA_ICONS.map((social, index) => (
          <a 
            key={index}
            href="#" 
            className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
            aria-label={social.name}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d={social.path} />
            </svg>
          </a>
        ))}
      </div>
    </div>
  </footer>
);

const Home = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506059612708-99d6c258160e?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
    >
      <Header 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          <span className="inline-block px-6 py-3 bg-white bg-opacity-80 rounded-lg shadow-lg border-b-4 border-purple-500">
            Nos meilleurs Hôtels en Tunisie
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HOTELS_DATA.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;