import React from 'react';
import { Link } from "react-router-dom";
import './App.css';

export default function Hotel1() {
  const hotelData = {
    name: "Mahdia Beach & Aquapark",
    location: "Hammamet, Tunisie",
    phone: "+216 72 280 000",
    address: "Station Touristique Yasmine Hammamet, 8050 Hammamet, Tunisie",
    images: [
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_8.jpg", 
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_9.jpg", 
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_17.jpg",
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_11.jpg"
    ],
    roomTypes: [
      "Premium Double Room",
      "Premium Triple Room", 
      "Premium Family Room",
      "Premium Room"
    ]
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-2">
                {hotelData.name}
              </h1>
              <p className="text-blue-200 text-lg md:text-xl">
                {hotelData.location} - Station touristique
              </p>
            </div>
            
            <div className="bg-blue-800/50 backdrop-blur-sm px-6 py-3 rounded-full border border-blue-600/30">
              <p className="font-semibold text-lg">{hotelData.phone}</p>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="mt-8">
            <ul className="flex flex-wrap space-x-8 text-base font-medium">
              {["Accueil", "Chambres", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="text-white hover:text-blue-200 transition-colors duration-300 pb-2 border-b-2 border-transparent hover:border-blue-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Gallery Section */}
      <section id="accueil" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Bienvenue au {hotelData.name}
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 text-lg mt-4 max-w-3xl mx-auto">
              Découvrez l'excellence d'un hôtel 4 étoiles alliant luxe discret et authenticité tunisienne
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotelData.images.map((image, index) => (
              <div 
                key={index} 
                className="group overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl"
              >
                <img
                  src={image}
                  alt={`${hotelData.name} - Vue ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="chambres" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Services & Équipements
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-12">
            {/* Hébergement */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-blue-800 mb-4">Hébergement</h3>
              <h4 className="text-xl font-semibold text-gray-800 mb-4">
                Découvrez l'Hôtel Royal Azur Thalassa
              </h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                L'Hôtel Royal Azur Thalassa propose une expérience tunisienne authentique à travers 
                ses espaces à caractère culturel profond. Grâce à son emplacement unique, contemplez 
                le coucher de soleil avec vue sur mer depuis notre piscine à débordement et profitez 
                d'infrastructures d'une qualité exceptionnelle.
              </p>
            </div>

            {/* Emplacement */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">
                Emplacement Privilégié
              </h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                Situé à un kilomètre de la célèbre médina de Hammamet, dans un jardin méditerranéen 
                dominant l'une des plus belles criques de sable fin du Cap Bon. À 1.3 km de la plage 
                de Aziza et à 2.6 km de celle de Mrezga.
              </p>
            </div>

            {/* Restauration */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">
                Restauration & Bars
              </h4>
              <p className="text-gray-600 mb-6 text-lg">
                Notre hôtel met à disposition de nos clients une expérience culinaire exceptionnelle :
              </p>
              <ul className="space-y-3 text-gray-600">
                {[
                  "Gastronomie Internationale en buffet",
                  "Dîner Thématique avec 3 soirées par semaine (pêcheur, asiatique & oriental)",
                  "Restaurant d'une capacité de 400 couverts",
                  "La Kasbah : restaurant à la carte avec spécialité tunisienne"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-600 mr-3 mt-1">•</span>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Types de Chambres */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">
                Hébergement Premium
              </h4>
              <p className="text-gray-600 mb-6 text-lg">
                L'hôtel dispose de 116 chambres Premium réparties comme suit :
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hotelData.roomTypes.map((room, index) => (
                  <div 
                    key={index} 
                    className="flex items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="w-4 h-4 bg-blue-500 rounded-full mr-4 flex-shrink-0"></div>
                    <span className="text-gray-700 font-medium text-lg">{room}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Prêt pour une expérience inoubliable ?
            </h3>
            <p className="text-blue-100 text-xl">
              Réservez dès maintenant votre séjour au {hotelData.name}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/reservation"
              state={{ hotelName: hotelData.name }}
              className="inline-flex items-center justify-center bg-white text-blue-800 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:bg-gray-50 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 min-w-[200px]"
            >
              Réserver Maintenant
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:bg-white/10 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 min-w-[200px]"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white pt-20 pb-8">
          <div className="pt-8 border-t border-blue-800 text-center">
            <p className="text-blue-300 text-lg">
              &copy; {new Date().getFullYear()} {hotelData.name}. Tous droits réservés.
            </p>
          </div>
      </footer>
    </div>
  );
}