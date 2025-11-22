import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from './supabase-client';
import './App.css';

function Annuler() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cin: '',
    np: '',
    hotel: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/inscrit", label: "Compte", icon: "user" },
    { path: "/", label: "Accueil", icon: "home" },
    { path: "/reservation", label: "Réserver", icon: "calendar" },
    { path: "/annuler", label: "Annuler", icon: "close" },
  ];

  const hotels = [
    "Royal Azur Hotel Thalassa",
    "Hotel Royal Jiinene",
    "Mahdia Beach & Aquapark",
    "The Residence Douz",
    "Le Petit Palais & Spa",
    "La Cigale"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    // Validation
    if (!formData.cin || !formData.np || !formData.hotel) {
      setError('Tous les champs sont obligatoires');
      setLoading(false);
      return;
    }

    try {
      // Vérifier si la réservation existe
      const { data: reservationData, error: reservationError } = await supabase
        .from('reservation')
        .select('*')
        .eq('cin', formData.cin)
        .eq('non_prenom', formData.np)
        .eq('hotel', formData.hotel);

      if (reservationError) throw reservationError;
      if (!reservationData || reservationData.length === 0) {
        throw new Error('Aucune réservation trouvée pour ces informations');
      }

      // Supprimer la réservation - Correction: utiliser les mêmes noms de colonnes que la sélection
      const { error: deleteError } = await supabase
        .from('reservation')
        .delete()
        .eq('cin', formData.cin)
        .eq('non_prenom', formData.np)
        .eq('hotel', formData.hotel);

      if (deleteError) throw deleteError;

      setSuccess(true);
      setTimeout(() => {
        navigate(`/compte?cin=${encodeURIComponent(formData.cin)}&np=${encodeURIComponent(formData.np)}`);
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506059612708-99d6c258160e?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
      {/* Header Professionnel */}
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

      {/* Section Principale avec Design Premium */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Carte d'Annulation Élégante */}
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 hover:shadow-3xl">
            <div className="p-8 sm:p-10">
              {/* En-tête avec Icône Animée */}
              <div className="text-center mb-10">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                </div>
                <h1 className="text-4xl font-bold text-white mb-3 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  Annulation
                </h1>
                <p className="text-gray-300 text-lg">Annulez votre réservation</p>
              </div>

              {/* Formulaire Professionnel */}
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Champ CIN */}
                <div className="group">
                  <div className="relative">
                    <input
                      type="text"
                      id="cin"
                      name="cin"
                      value={formData.cin}
                      onChange={handleChange}
                      className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                      placeholder="Numéro CIN"
                      required
                      pattern="[0-9]{8}"
                      title="Le CIN doit contenir 8 chiffres"
                      maxLength="8"
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                      <svg className="w-6 h-6 text-gray-400 group-focus-within:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mt-2 ml-2">8 chiffres requis</p>
                </div>

                {/* Champ Nom & Prénom */}
                <div className="group">
                  <div className="relative">
                    <input
                      type="text"
                      id="np"
                      name="np"
                      value={formData.np}
                      onChange={handleChange}
                      className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                      placeholder="Nom & Prénom"
                      required
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                      <svg className="w-6 h-6 text-gray-400 group-focus-within:text-pink-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Champ Hôtel */}
                <div className="group">
                  <div className="relative">
                    <select
                      id="hotel"
                      name="hotel"
                      value={formData.hotel}
                      onChange={handleChange}
                      className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white focus:outline-none focus:border-red-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium appearance-none"
                      required
                    >
                      <option value="" className="text-gray-700">Sélectionnez un hôtel</option>
                      {hotels.map((hotel, index) => (
                        <option key={index} value={hotel} className="text-gray-700">{hotel}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                      <svg className="w-6 h-6 text-gray-400 group-focus-within:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v10a2 2 0 002 2h6M8 7l4-4 4 4M8 7l4 4 4-4" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Bouton d'Annulation Premium */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-5 px-8 rounded-2xl text-white font-bold text-lg shadow-2xl transition-all duration-300 transform ${
                    loading 
                      ? 'bg-gray-500 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 hover:shadow-3xl hover:scale-105 active:scale-95'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Annulation en cours...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      Annuler la réservation
                      <svg className="w-6 h-6 ml-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </span>
                  )}
                </button>
              </form>

              {/* Messages d'État Professionnels */}
              {error && (
                <div className="mt-8 p-6 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl shadow-lg">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">{error}</p>
                    </div>
                  </div>
                </div>
              )}
              
              {success && (
                <div className="mt-8 p-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-lg">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">Réservation annulée avec succès! Redirection...</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer Professionnel */}
      <footer className="bg-gray-900 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Chi5a.tn. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}

export default Annuler;