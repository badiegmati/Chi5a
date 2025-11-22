import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import supabase from './supabase-client';

function Compte() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [clientData, setClientData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndices, setCurrentImageIndices] = useState({});

  const cin = queryParams.get('cin');
  const np = queryParams.get('np');
  
  const hotelImages = {
    "Royal Azur Hotel Thalassa": [
      "https://www.resabo.com/cr.fwk/images/hotels/Hotel-8905-20230102-095053.jpg", 
      "https://www.resabo.com/cr.fwk/images/hotels/Hotel-8905-20230524-115838.jpg", 
      "https://www.resabo.com/cr.fwk/images/hotels/Hotel-8905-20230524-115552.jpg",
      "https://www.resabo.com/cr.fwk/images/hotels/Hotel-8905-20221115-030922.jpg",
    ],
    "Hotel Royal Jiinene": [
      "https://image.resabooking.com/images/image_panoramique/Marhaba_Palace_2.jpg", 
      "https://image.resabooking.com/images/hotel/marhaba_palace_6.jpg", 
      "https://image.resabooking.com/images/hotel/marhaba_palace_14.jpg",
      "https://image.resabooking.com/images/hotel/marhaba_palace_15.jpg"
    ],
    "Mahdia Beach & Aquapark": [
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_8.jpg", 
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_9.jpg", 
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_17.jpg",
      "https://image.resabooking.com/images/hotel/Iberostar_Royal_El_Mansour_et_Thalasso_11.jpg"
    ],
    "The Residence Douz": [
      "https://image.resabooking.com/images/image_panoramique/Sahara_Douz_2.jpg", 
      "https://image.resabooking.com/images/hotel/Sahara_Douz_18.jpg", 
      "https://image.resabooking.com/images/hotel/El_Mouradi_Douz_9.jpg",
      "https://image.resabooking.com/images/hotel/Sahara_Douz_19.jpg"
    ],
    "Le Petit Palais & Spa": [
      "https://image.resabooking.com/images/hotel/petit_palais_&_spa_7.jpg", 
      "https://image.resabooking.com/images/hotel/Petit_Palais_&_SPA_16.jpg", 
      "https://image.resabooking.com/images/hotel/petit_palais_&_spa_5.jpg",
      "https://image.resabooking.com/images/hotel/petit_palais_&_spa_13.jpg"
    ],
    "La Cigale": [
      "https://image.resabooking.com/images/image_panoramique/La_Cigale_2.jpg", 
      "https://image.resabooking.com/images/hotel/La_Cigale_4.jpg", 
      "https://image.resabooking.com/images/hotel/La_Cigale_7.jpg",
      "https://image.resabooking.com/images/hotel/La_Cigale_8.jpg"
    ]
  };

  const navItems = [
    { path: "/inscrit", label: "Compte", icon: "user" },
    { path: "/", label: "Accueil", icon: "home" },
    { path: "/reservation", label: "Réserver", icon: "calendar" },
    { path: "/annuler", label: "Annuler", icon: "close" }
  ];

  const socialMediaIcons = [
    {
      name: "Facebook",
      path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
    },
    {
      name: "Instagram",
      path: "M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
    }
  ];

  useEffect(() => {
    const fetchClientData = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('reservation')
          .select(`
            cin,
            non_prenom,
            email,
            nombre_personnes,
            date_a,
            date_s,
            hotel
          `)
          .eq('cin', cin)
          .eq('non_prenom', np);

        if (error) throw error;

        if (data && data.length > 0) {
          setClientData(data);
          const initialIndices = {};
          data.forEach(reservation => {
            initialIndices[reservation.hotel] = 0;
          });
          setCurrentImageIndices(initialIndices);
        } else {
          setError('Aucune réservation trouvée pour ce client');
        }
      } catch (err) {
        console.error('Erreur lors du chargement des données:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (cin && np) {
      fetchClientData();
    } else {
      setError('Informations de connexion manquantes');
      setLoading(false);
    }
  }, [cin, np]);

  useEffect(() => {
    if (clientData.length > 0) {
      const intervals = clientData.map(reservation => {
        return setInterval(() => {
          setCurrentImageIndices(prev => ({
            ...prev,
            [reservation.hotel]: (prev[reservation.hotel] + 1) % hotelImages[reservation.hotel].length
          }));
        }, 3000);
      });

      return () => intervals.forEach(interval => clearInterval(interval));
    }
  }, [clientData]);

  const LoadingSpinner = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="text-xl font-semibold text-gray-700">Chargement de vos réservations...</div>
      </div>
    </div>
  );

  const ErrorDisplay = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6 text-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100">
        <div className="text-red-500 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Une erreur est survenue</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <div className="space-y-3">
          <Link 
            to="/inscrit" 
            className="inline-block w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Vérifier mes informations
          </Link>
          <Link 
            to="/reservation" 
            className="inline-block w-full px-6 py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-xl transition-all duration-300"
          >
            Faire une réservation
          </Link>
        </div>
      </div>
    </div>
  );

  const Header = () => (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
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

          <nav className="hidden md:flex items-center space-x-1 bg-white/80 rounded-2xl px-2 py-1 shadow-sm">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="group px-5 py-2.5 text-gray-600 hover:text-blue-600 font-medium text-sm transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md flex items-center"
              >
                <span className="mr-2.5">
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon === "user" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />}
                    {item.icon === "home" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />}
                    {item.icon === "calendar" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />}
                    {item.icon === "close" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />}
                  </svg>
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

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

        {isMobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-gray-200/50 bg-white/95 backdrop-blur-md rounded-2xl mt-2 shadow-xl">
            <div className="space-y-2">
              {navItems.map((item, index) => (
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
                      {item.icon === "calendar" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />}
                      {item.icon === "close" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />}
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
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Chi5a.tn</h3>
            <p className="text-gray-400">Votre plateforme de réservation d'hôtels en Tunisie.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navItems.map((item, index) => (
                <li key={index}>
                  <Link 
                    to={item.path} 
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>contact@chi5a.tn</li>
              <li>+216 12 345 678</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              {socialMediaIcons.map((social, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
                  aria-label={social.name}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Chi5a.tn. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="text-center mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Bonjour, <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">{clientData[0]?.non_prenom}</span>
            </h1>
            <p className="text-lg text-gray-600 mb-4">Voici le récapitulatif de vos réservations</p>
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1 w-20 mx-auto rounded-full"></div>
          </div>
        </section>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-10 border border-gray-100">
          <div className="p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100 flex items-center">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Vos informations personnelles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm font-medium text-gray-500 mb-1">Numéro CIN</p>
                  <p className="text-lg font-semibold text-gray-800">{clientData[0]?.cin}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm font-medium text-gray-500 mb-1">Email</p>
                  <p className="text-lg font-semibold text-gray-800">{clientData[0]?.email}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm font-medium text-gray-500 mb-1">Nom complet</p>
                  <p className="text-lg font-semibold text-gray-800">{clientData[0]?.non_prenom}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm font-medium text-gray-500 mb-1">Nombre de réservations</p>
                  <p className="text-lg font-semibold text-gray-800">{clientData.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="space-y-8">
          {clientData.map((reservation, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="text-xl font-bold text-white">
                    Réservation #{index + 1}
                  </h3>
                  <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                    {reservation.hotel}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
                <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={hotelImages[reservation.hotel][currentImageIndices[reservation.hotel] || 0]}
                    alt={reservation.hotel}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h4 className="text-xl font-bold mb-2">{reservation.hotel}</h4>
                    <div className="flex space-x-2">
                      {hotelImages[reservation.hotel].map((_, imgIndex) => (
                        <button
                          key={imgIndex}
                          onClick={() => setCurrentImageIndices(prev => ({
                            ...prev,
                            [reservation.hotel]: imgIndex
                          }))}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            currentImageIndices[reservation.hotel] === imgIndex 
                              ? 'bg-white scale-110' 
                              : 'bg-white/50 hover:bg-white/70'
                          }`}
                          aria-label={`Image ${imgIndex + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100">
                      <p className="text-sm font-medium text-gray-500 mb-1">Date d'arrivée</p>
                      <p className="text-lg font-semibold text-gray-800">{reservation.date_a}</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100">
                      <p className="text-sm font-medium text-gray-500 mb-1">Date de départ</p>
                      <p className="text-lg font-semibold text-gray-800">{reservation.date_s}</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100">
                      <p className="text-sm font-medium text-gray-500 mb-1">Nombre de personnes</p>
                      <p className="text-lg font-semibold text-gray-800">{reservation.nombre_personnes}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Galerie de l'hôtel
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {hotelImages[reservation.hotel].slice(0,4).map((img, imgIndex) => (
                        <div 
                          key={imgIndex}
                          className="group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-blue-500"
                        >
                          <button
                            onClick={() => setCurrentImageIndices(prev => ({
                              ...prev,
                              [reservation.hotel]: imgIndex
                            }))}
                            className="w-full h-full focus:outline-none"
                          >
                            <img
                              src={img}
                              alt={`${reservation.hotel} ${imgIndex + 1}`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                          </button>
                          {currentImageIndices[reservation.hotel] === imgIndex && (
                            <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full shadow-lg">
                              Actuelle
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Compte;