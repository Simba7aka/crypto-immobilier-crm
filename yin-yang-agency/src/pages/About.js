import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cream via-white to-skyblue bg-opacity-20 py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy mb-8 leading-tight">
            À Propos de Yin Yang
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Yin Yang, c'est une histoire de passion et d'équilibre.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              Deux visions complémentaires réunies par une même idée : aider les marques algériennes à exprimer leur vraie essence à travers le digital.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nous croyons que chaque entreprise possède une identité unique qui mérite d'être révélée et amplifiée. Notre mission est de créer ce pont entre votre ambition et sa réalisation, en combinant stratégie rigoureuse et créativité audacieuse.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-cream to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy text-center mb-16">
            Nos Valeurs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-orange to-blue rounded-2xl flex items-center justify-center mb-6">
                <span className="text-4xl">⚖️</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">Équilibre</h3>
              <p className="text-gray-600 leading-relaxed">
                Nous croyons en l'harmonie parfaite entre stratégie et créativité. Comme le Yin et le Yang, ces deux forces complémentaires créent l'équilibre nécessaire à votre succès digital.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-teal to-skyblue rounded-2xl flex items-center justify-center mb-6">
                <span className="text-4xl">🇩🇿</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">Ancrage Local</h3>
              <p className="text-gray-600 leading-relaxed">
                Une expertise profonde du marché algérien, de ses spécificités culturelles et de ses opportunités. Nous parlons votre langue et comprenons votre contexte.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-blue to-navy rounded-2xl flex items-center justify-center mb-6">
                <span className="text-4xl">🚀</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Nous restons à l'affût des dernières tendances digitales pour vous offrir des solutions modernes et performantes qui vous démarquent de la concurrence.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-orange to-teal rounded-2xl flex items-center justify-center mb-6">
                <span className="text-4xl">📈</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy mb-4">Impact Mesurable</h3>
              <p className="text-gray-600 leading-relaxed">
                Des résultats concrets et mesurables. Nous nous engageons à vous fournir des indicateurs clairs pour suivre l'évolution de votre présence digitale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-navy to-blue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">
            Notre Mission
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed opacity-90 mb-10">
            Créer le pont entre ambition et réalisation pour les entrepreneurs algériens
          </p>
          <p className="text-lg leading-relaxed opacity-80 max-w-3xl mx-auto">
            Nous nous engageons à transformer vos idées en projets digitaux réussis, en vous accompagnant avec expertise, passion et dévouement à chaque étape de votre parcours.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-6">
            Travaillons Ensemble
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Prêt à donner vie à votre projet digital? Contactez-nous pour une consultation gratuite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-orange text-white px-8 py-4 rounded-full text-base font-medium hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
            >
              Nous contacter
            </Link>
            <Link
              to="/services"
              className="bg-white text-navy border-2 border-navy px-8 py-4 rounded-full text-base font-medium hover:bg-navy hover:text-white transition-all shadow-lg"
            >
              Découvrir nos services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
