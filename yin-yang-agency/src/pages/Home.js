import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cream via-white to-skyblue bg-opacity-20 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-navy mb-6 leading-tight">
              Think. Design. Connect.
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed">
              L'équilibre parfait entre stratégie et créativité pour construire votre présence digitale en Algérie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-orange text-white px-8 py-4 rounded-full text-base font-medium hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
              >
                Réserver une consultation gratuite
              </Link>
              <Link
                to="/services"
                className="bg-white text-navy border-2 border-navy px-8 py-4 rounded-full text-base font-medium hover:bg-navy hover:text-white transition-all shadow-lg"
              >
                Découvrir nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy text-center mb-16">
            Pourquoi Yin Yang?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange to-blue rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="font-semibold text-xl text-navy mb-3">Expertise locale</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Une connaissance approfondie du marché algérien et de ses spécificités.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-teal to-skyblue rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="font-semibold text-xl text-navy mb-3">Accompagnement personnalisé</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Un suivi sur mesure adapté à vos besoins et objectifs spécifiques.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue to-navy rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="font-semibold text-xl text-navy mb-3">Résultats mesurables</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Des indicateurs clairs et un reporting transparent pour suivre votre croissance.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange to-teal rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="font-semibold text-xl text-navy mb-3">Réactivité</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Une équipe disponible et réactive pour répondre rapidement à vos besoins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-gradient-to-br from-cream to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-orange to-blue rounded-2xl flex items-center justify-center mb-6">
                <span className="text-4xl">🚀</span>
              </div>
              <h3 className="font-serif text-3xl font-bold text-navy mb-4">
                Accompagnement de Projet
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                De l'analyse à la croissance
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Nous vous accompagnons à chaque étape de votre projet digital, de la conception stratégique jusqu'au déploiement et à l'optimisation continue.
              </p>
              <Link
                to="/services"
                className="inline-block text-orange font-medium hover:text-blue transition-colors"
              >
                En savoir plus →
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-teal to-skyblue rounded-2xl flex items-center justify-center mb-6">
                <span className="text-4xl">💡</span>
              </div>
              <h3 className="font-serif text-3xl font-bold text-navy mb-4">
                Consultation & Formation
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                Formations pratiques et coaching
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Des formations sur mesure et des sessions de coaching pour développer vos compétences digitales et celles de votre équipe.
              </p>
              <Link
                to="/services"
                className="inline-block text-orange font-medium hover:text-blue transition-colors"
              >
                En savoir plus →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy text-center mb-16">
            Notre Processus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-gradient-to-br from-orange to-blue p-8 rounded-2xl shadow-lg text-white h-full">
                <div className="text-5xl font-bold mb-4 opacity-50">01</div>
                <h3 className="font-semibold text-xl mb-3">Écoute & Analyse</h3>
                <p className="text-sm leading-relaxed opacity-90">
                  Comprendre vos besoins, votre marché et vos objectifs pour définir une stratégie adaptée.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-gradient-to-br from-teal to-skyblue p-8 rounded-2xl shadow-lg text-white h-full">
                <div className="text-5xl font-bold mb-4 opacity-50">02</div>
                <h3 className="font-semibold text-xl mb-3">Stratégie & Conception</h3>
                <p className="text-sm leading-relaxed opacity-90">
                  Élaborer un plan d'action détaillé et concevoir les solutions adaptées à votre projet.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue to-navy p-8 rounded-2xl shadow-lg text-white h-full">
                <div className="text-5xl font-bold mb-4 opacity-50">03</div>
                <h3 className="font-semibold text-xl mb-3">Création & Déploiement</h3>
                <p className="text-sm leading-relaxed opacity-90">
                  Mettre en œuvre les solutions créatives et techniques pour donner vie à votre projet.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="bg-gradient-to-br from-orange to-teal p-8 rounded-2xl shadow-lg text-white h-full">
                <div className="text-5xl font-bold mb-4 opacity-50">04</div>
                <h3 className="font-semibold text-xl mb-3">Suivi & Optimisation</h3>
                <p className="text-sm leading-relaxed opacity-90">
                  Analyser les performances et optimiser continuellement pour maximiser vos résultats.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy to-blue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Prêt à démarrer votre projet?
          </h2>
          <p className="text-lg md:text-xl mb-10 opacity-90">
            Discutons de vos objectifs et construisons ensemble votre succès digital.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-orange text-white px-8 py-4 rounded-full text-base font-medium hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
            >
              Réserver une consultation gratuite
            </Link>
            <Link
              to="/services"
              className="bg-white text-navy px-8 py-4 rounded-full text-base font-medium hover:bg-gray-100 transition-all shadow-lg"
            >
              Voir nos offres
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
