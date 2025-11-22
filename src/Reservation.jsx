import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from './supabase-client';
import './App.css';

function Reservation() {
  const navigate = useNavigate();
  const [reservation, setReservation] = useState({
    cin: '',
    np: '',
    email: '',
    num: 1,
    date_a: '',
    date_s: '',
    hotel: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [connectionTested, setConnectionTested] = useState(false);

  // Test de connexion au chargement
  useEffect(() => {
    const testConnection = async () => {
      try {
        const { error } = await supabase
          .from('client')
          .select('count')
          .limit(1);
        
        if (error) {
          console.error('Erreur de connexion à Supabase:', error);
          setError('Base de données temporairement indisponible. Veuillez réessayer.');
        } else {
          setConnectionTested(true);
        }
      } catch (err) {
        console.error('Erreur de test de connexion:', err);
        setError('Impossible de se connecter à la base de données.');
      }
    };

    testConnection();
  }, []);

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
    setReservation(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    setError('');

    if (!reservation.cin || !reservation.np || !reservation.email || !reservation.hotel || !reservation.date_a || !reservation.date_s) {
      setError('Tous les champs sont obligatoires');
      return false;
    }

    if (reservation.cin.length !== 8 || !/^\d+$/.test(reservation.cin)) {
      setError('Le CIN doit contenir exactement 8 chiffres');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reservation.email)) {
      setError('Veuillez entrer une adresse email valide');
      return false;
    }

    const arrivalDate = new Date(reservation.date_a);
    const departureDate = new Date(reservation.date_s);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (arrivalDate < today) {
      setError('La date d\'arrivée ne peut pas être dans le passé');
      return false;
    }

    if (departureDate <= arrivalDate) {
      setError('La date de départ doit être après la date d\'arrivée');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      // Vérifier d'abord si le client existe
      const { data: existingClient, error: clientError } = await supabase
        .from('client')
        .select('*')
        .eq('cin', reservation.cin);

      if (clientError) {
        console.error('Erreur client:', clientError);
        throw new Error('Erreur de connexion à la base de données. Code: ' + clientError.code);
      }

      // Si le client n'existe pas, le créer
      if (!existingClient || existingClient.length === 0) {
        const { error: insertClientError } = await supabase
          .from('client')
          .insert([{
            cin: reservation.cin,
            non_prenom: reservation.np,
            email: reservation.email
          }]);

        if (insertClientError) {
          console.error('Erreur création client:', insertClientError);
          if (insertClientError.code === '23505') {
            throw new Error('Un client avec ce CIN existe déjà');
          }
          throw new Error('Erreur lors de la création du client: ' + insertClientError.message);
        }
      } else {
        // Vérifier que les informations correspondent au client existant
        const client = existingClient[0];
        if (client.non_prenom !== reservation.np || client.email !== reservation.email) {
          throw new Error('Les informations ne correspondent pas à celles enregistrées pour ce CIN');
        }
      }

      // Vérifier s'il y a déjà une réservation pour les mêmes dates et hôtel
      const { data: existingReservations, error: reservationCheckError } = await supabase
        .from('reservation')
        .select('*')
        .eq('cin', reservation.cin)
        .eq('hotel', reservation.hotel)
        .or(`date_a.lte.${reservation.date_s},date_s.gte.${reservation.date_a}`);

      if (reservationCheckError) {
        console.error('Erreur vérification réservation:', reservationCheckError);
        throw new Error('Erreur lors de la vérification des réservations: ' + reservationCheckError.message);
      }

      if (existingReservations && existingReservations.length > 0) {
        // Vérifier plus précisément le chevauchement des dates
        const hasOverlap = existingReservations.some(res => {
          const resStart = new Date(res.date_a);
          const resEnd = new Date(res.date_s);
          const newStart = new Date(reservation.date_a);
          const newEnd = new Date(reservation.date_s);
          
          return (newStart < resEnd && newEnd > resStart);
        });

        if (hasOverlap) {
          throw new Error('Vous avez déjà une réservation pour cet hôtel sur ces dates');
        }
      }

      // Créer la réservation
      const { data: _newReservation, error: reservationError } = await supabase
        .from('reservation')
        .insert([{
          cin: reservation.cin,
          non_prenom: reservation.np,
          email: reservation.email,
          nombre_personnes: parseInt(reservation.num),
          date_a: reservation.date_a,
          date_s: reservation.date_s,
          hotel: reservation.hotel
        }])
        .select();

      if (reservationError) {
        console.error('Erreur réservation:', reservationError);
        throw new Error('Erreur lors de la création de la réservation: ' + reservationError.message);
      }

      setMessage('Réservation effectuée avec succès! Redirection vers votre compte...');
      
      // Stocker les valeurs pour la redirection avant la réinitialisation
      const { cin, np } = reservation;
      
      // Réinitialiser le formulaire
      setTimeout(() => {
        setReservation({
          cin: '',
          np: '',
          email: '',
          num: 1,
          date_a: '',
          date_s: '',
          hotel: ''
        });
        
        // Redirection vers la page de compte avec navigate
        navigate(`/compte?cin=${encodeURIComponent(cin)}&np=${encodeURIComponent(np)}`);
      }, 2000);

    } catch (error) {
      console.error('Erreur complète:', error);
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        setError('Erreur de connexion. Vérifiez votre connexion internet.');
      } else if (error.message.includes('JWT')) {
        setError('Erreur d\'authentification. Vérifiez votre configuration Supabase.');
      } else {
        setError(error.message || 'Une erreur est survenue lors de la réservation');
      }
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
        <div className="w-full max-w-2xl">
          {/* Carte de Réservation Élégante */}
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 hover:shadow-3xl">
            <div className="p-8 sm:p-10">
              {/* En-tête avec Icône Animée */}
              <div className="text-center mb-10">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <h1 className="text-4xl font-bold text-white mb-3 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  Réservation
                </h1>
                <p className="text-gray-300 text-lg">Remplissez le formulaire pour réserver votre séjour</p>
                
                {!connectionTested && (
                  <div className="mt-6 p-4 bg-yellow-500/20 border border-yellow-400/30 rounded-2xl">
                    <div className="flex items-center">
                      <svg className="h-6 w-6 text-yellow-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <p className="text-yellow-200 text-sm">Vérification de la connexion à la base de données...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Formulaire Professionnel */}
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Champ CIN */}
                  <div className="group">
                    <div className="relative">
                      <input
                        type="text"
                        id="cin"
                        name="cin"
                        value={reservation.cin}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                        placeholder="Numéro CIN"
                        required
                        pattern="[0-9]{8}"
                        title="Le CIN doit contenir 8 chiffres"
                        maxLength="8"
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <svg className="w-6 h-6 text-gray-400 group-focus-within:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                        value={reservation.np}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                        placeholder="Nom & Prénom"
                        required
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <svg className="w-6 h-6 text-gray-400 group-focus-within:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Champ Email */}
                  <div className="group md:col-span-2">
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={reservation.email}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                        placeholder="Adresse email"
                        required
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <svg className="w-6 h-6 text-gray-400 group-focus-within:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Champ Nombre de Personnes */}
                  <div className="group">
                    <div className="relative">
                      <input
                        type="number"
                        id="num"
                        name="num"
                        min="1"
                        max="10"
                        value={reservation.num}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                        placeholder="Nombre de personnes"
                        required
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <svg className="w-6 h-6 text-gray-400 group-focus-within:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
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
                        value={reservation.hotel}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium appearance-none"
                        required
                      >
                        <option value="" className="text-gray-700">Sélectionnez un hôtel</option>
                        {hotels.map((hotel, index) => (
                          <option key={index} value={hotel} className="text-gray-700">{hotel}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <svg className="w-6 h-6 text-gray-400 group-focus-within:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Champ Date d'Arrivée */}
                  <div className="group">
                    <div className="relative">
                      <input
                        type="date"
                        id="date_a"
                        name="date_a"
                        value={reservation.date_a}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <svg className="w-6 h-6 text-gray-400 group-focus-within:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mt-2 ml-2">Date d'arrivée</p>
                  </div>

                  {/* Champ Date de Départ */}
                  <div className="group">
                    <div className="relative">
                      <input
                        type="date"
                        id="date_s"
                        name="date_s"
                        value={reservation.date_s}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 text-lg font-medium"
                        required
                        min={reservation.date_a || new Date().toISOString().split('T')[0]}
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <svg className="w-6 h-6 text-gray-400 group-focus-within:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mt-2 ml-2">Date de départ</p>
                  </div>
                </div>

                {/* Bouton de Réservation Premium */}
                <button
                  type="submit"
                  disabled={loading || !connectionTested}
                  className={`w-full py-5 px-8 rounded-2xl text-white font-bold text-lg shadow-2xl transition-all duration-300 transform ${
                    loading || !connectionTested
                      ? 'bg-gray-500 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-3xl hover:scale-105 active:scale-95'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Traitement en cours...
                    </span>
                  ) : !connectionTested ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Connexion en cours...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      Confirmer la réservation
                      <svg className="w-6 h-6 ml-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  )}
                </button>
              </form>

              {/* Messages d'État Professionnels */}
              {message && (
                <div className="mt-8 p-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-lg">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">{message}</p>
                    </div>
                  </div>
                </div>
              )}
              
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

export default Reservation;