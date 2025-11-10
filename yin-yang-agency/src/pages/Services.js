import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cream via-white to-skyblue bg-opacity-20 py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy mb-8 leading-tight">
            Nos Services
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Des solutions sur mesure pour accompagner votre croissance digitale
          </p>
        </div>
      </section>

      {/* Accompagnement de Projet Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
              Accompagnement de Projet
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              De l'analyse à la croissance, nous vous accompagnons à chaque étape de votre projet digital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pack Starter */}
            <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-orange">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-navy mb-2">Pack Starter</h3>
                <p className="text-gray-600 text-sm">Pour démarrer votre projet</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Étude de marché approfondie</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Analyse de faisabilité</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Création identité visuelle</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Charte graphique complète</span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="block w-full bg-orange text-white text-center px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg"
              >
                Réserver une consultation
              </Link>
            </div>

            {/* Pack Croissance - Popular */}
            <div className="bg-gradient-to-br from-orange to-blue p-8 rounded-3xl shadow-2xl transform md:scale-105 text-white relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-navy text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Plus populaire
                </span>
              </div>
              
              <div className="mb-6 mt-4">
                <h3 className="font-serif text-2xl font-bold mb-2">Pack Croissance</h3>
                <p className="text-white text-opacity-90 text-sm">Pour développer votre activité</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="mr-3 mt-1">✓</span>
                  <span className="font-medium">Tout du Pack Starter +</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1">✓</span>
                  <span>Business plan détaillé</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1">✓</span>
                  <span>Stratégie de communication</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1">✓</span>
                  <span>Positionnement de marque</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1">✓</span>
                  <span>Plan d'action digital complet</span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="block w-full bg-white text-navy text-center px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-all shadow-md hover:shadow-lg"
              >
                Réserver une consultation
              </Link>
            </div>

            {/* Pack Premium */}
            <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-teal">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-navy mb-2">Pack Premium</h3>
                <p className="text-gray-600 text-sm">Pour une croissance accélérée</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700 font-medium">Tout du Pack Croissance +</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Social Media Management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Production de contenu</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Campagnes publicitaires</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Reporting mensuel détaillé</span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="block w-full bg-teal text-white text-center px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg"
              >
                Réserver une consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation & Formation Section */}
      <section className="py-20 bg-gradient-to-br from-cream to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
              Consultation & Formation
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Développez vos compétences et celles de votre équipe avec nos formations sur mesure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pack Digital Starter */}
            <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange to-blue rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">📚</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">Pack Digital Starter</h3>
              <p className="text-gray-600 mb-6">Formation en ligne complète</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Cours vidéo marketing digital</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Templates téléchargeables</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Accès communauté privée</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Certificat de formation</span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="block w-full bg-orange text-white text-center px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md"
              >
                En savoir plus
              </Link>
            </div>

            {/* Pack Coaching Pro */}
            <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-teal to-skyblue rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">Pack Coaching Pro</h3>
              <p className="text-gray-600 mb-6">Accompagnement personnalisé</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">3 sessions de coaching (1h)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Audit présence en ligne</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Plan d'action personnalisé</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Suivi pendant 30 jours</span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="block w-full bg-teal text-white text-center px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md"
              >
                En savoir plus
              </Link>
            </div>

            {/* Pack Évolution Carrière */}
            <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue to-navy rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">💼</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">Pack Évolution Carrière</h3>
              <p className="text-gray-600 mb-6">Boostez votre profil professionnel</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-blue mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Refonte CV professionnel</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Lettre de motivation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Présentation professionnelle</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue mr-3 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">Optimisation profil LinkedIn</span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="block w-full bg-blue text-white text-center px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md"
              >
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy to-blue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Besoin d'un service personnalisé?
          </h2>
          <p className="text-lg md:text-xl mb-10 opacity-90">
            Chaque projet est unique. Contactez-nous pour discuter de vos besoins spécifiques.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-orange text-white px-8 py-4 rounded-full text-base font-medium hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
          >
            Réserver une consultation gratuite
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
