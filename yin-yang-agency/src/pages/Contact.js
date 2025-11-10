import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Merci pour votre message! Nous vous répondrons sous 24h maximum.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cream via-white to-skyblue bg-opacity-20 py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy mb-8 leading-tight">
            Contactez-nous
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Prêt à démarrer votre projet? Discutons de vos objectifs.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
              <h2 className="font-serif text-3xl font-bold text-navy mb-6">
                Envoyez-nous un message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all"
                    placeholder="votre.email@exemple.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all"
                    placeholder="+213 XXX XXX XXX"
                  />
                </div>

                {/* Service Dropdown */}
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    Service intéressé *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all bg-white"
                  >
                    <option value="">Sélectionnez un service</option>
                    <option value="pack-starter">Pack Starter</option>
                    <option value="pack-croissance">Pack Croissance</option>
                    <option value="pack-premium">Pack Premium</option>
                    <option value="digital-starter">Pack Digital Starter</option>
                    <option value="coaching-pro">Pack Coaching Pro</option>
                    <option value="evolution-carriere">Pack Évolution Carrière</option>
                    <option value="autre">Autre / Consultation</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all resize-none"
                    placeholder="Parlez-nous de votre projet..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-orange text-white px-8 py-4 rounded-full text-base font-medium hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
                >
                  Envoyer ma demande
                </button>
              </form>
            </div>

            {/* Right Side - Quick Contact */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-orange to-blue p-8 md:p-10 rounded-3xl shadow-xl text-white">
                <h2 className="font-serif text-3xl font-bold mb-6">
                  Contactez-nous directement
                </h2>
                <div className="space-y-6">
                  {/* Calendly */}
                  <a
                    href="https://calendly.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start p-4 bg-white bg-opacity-20 rounded-2xl hover:bg-opacity-30 transition-all"
                  >
                    <span className="text-3xl mr-4">📅</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Réserver un appel gratuit</h3>
                      <p className="text-sm opacity-90">Consultation découverte de 30 minutes</p>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/213XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start p-4 bg-white bg-opacity-20 rounded-2xl hover:bg-opacity-30 transition-all"
                  >
                    <span className="text-3xl mr-4">💬</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Discuter sur WhatsApp</h3>
                      <p className="text-sm opacity-90">Réponse rapide et directe</p>
                    </div>
                  </a>

                  {/* Email */}
                  <div className="flex items-start p-4 bg-white bg-opacity-20 rounded-2xl">
                    <span className="text-3xl mr-4">📧</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Email</h3>
                      <p className="text-sm opacity-90">contact@yinyangagency.dz</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start p-4 bg-white bg-opacity-20 rounded-2xl">
                    <span className="text-3xl mr-4">📍</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Localisation</h3>
                      <p className="text-sm opacity-90">Alger, Algérie</p>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="mt-8 pt-8 border-t border-white border-opacity-20">
                  <h3 className="font-semibold text-lg mb-4">Suivez-nous</h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
                    >
                      <span className="text-2xl">📷</span>
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
                    >
                      <span className="text-2xl">💼</span>
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
                    >
                      <span className="text-2xl">👥</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Response Time Note */}
              <div className="bg-cream p-6 rounded-2xl border border-orange border-opacity-20">
                <p className="text-navy text-center">
                  <span className="font-semibold">⏱️ Nous vous répondons sous 24h maximum</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
