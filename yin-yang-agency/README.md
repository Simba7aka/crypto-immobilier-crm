# Yin Yang Agency - Website

Un site web moderne et minimaliste pour **Yin Yang Agency**, une agence de marketing digital en Algérie.

## 🎨 Design

- **Style**: Clean, professionnel, premium avec un design équilibré et des espaces généreux
- **Langue**: Français
- **Typographie**: 
  - Playfair Display (serif) pour les titres
  - Inter (sans-serif) pour le corps du texte

## 🎨 Palette de Couleurs

```css
Orange: #F7931E
Blue: #1B75BB
Teal: #4CA3AF
Navy: #0C1C2C
Cream: #F4EEDC
Sky Blue: #91C3D3
```

## 📄 Pages

### 1. Accueil (Home)
- **Hero Section**: Tagline "Think. Design. Connect." avec 2 CTA buttons
- **Pourquoi Yin Yang**: 4 cartes avec icônes (Expertise locale, Accompagnement personnalisé, Résultats mesurables, Réactivité)
- **Services Overview**: 2 grandes cartes (Accompagnement de Projet, Consultation & Formation)
- **Notre Processus**: 4 étapes en timeline (Écoute & Analyse, Stratégie & Conception, Création & Déploiement, Suivi & Optimisation)
- **CTA Section**: Appel à l'action final

### 2. À Propos (About)
- **Intro**: Histoire de passion et d'équilibre
- **Nos Valeurs**: 4 cartes (Équilibre, Ancrage Local, Innovation, Impact Mesurable)
- **Notre Mission**: "Créer le pont entre ambition et réalisation pour les entrepreneurs algériens"

### 3. Services
#### Accompagnement de Projet (3 packs):
- **Pack Starter**: Étude de marché, Analyse de faisabilité, Identité visuelle, Charte graphique
- **Pack Croissance** [Plus populaire]: Tout du Starter + Business plan, Stratégie communication, Positionnement, Plan d'action digital
- **Pack Premium**: Tout du Croissance + Social Media Management, Production contenu, Campagnes publicitaires, Reporting mensuel

#### Consultation & Formation (3 packs):
- **Pack Digital Starter**: Cours vidéo, Templates, Accès communauté, Certificat
- **Pack Coaching Pro**: 3 sessions, Audit présence en ligne, Plan d'action, Suivi 30 jours
- **Pack Évolution Carrière**: Refonte CV, Lettre motivation, Présentation professionnelle

### 4. Contact
- **Formulaire de contact**: Prénom & Nom, Email, Téléphone, Service intéressé, Message
- **Contact rapide**: 
  - 📅 Réserver un appel gratuit (Calendly)
  - 💬 WhatsApp
  - 📧 Email: contact@yinyangagency.dz
  - 📍 Alger, Algérie
  - Réseaux sociaux: Instagram, LinkedIn, Facebook

## 🚀 Technologies Utilisées

- **React** 18.x
- **React Router DOM** 6.x
- **Tailwind CSS** 3.4.1
- **PostCSS** avec autoprefixer

## 📦 Installation

```bash
cd yin-yang-agency
npm install
```

## 🏃‍♂️ Démarrage

### Mode Développement
```bash
npm start
```
Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

### Build Production
```bash
npm run build
```
Les fichiers optimisés seront générés dans le dossier `build/`

### Déploiement
```bash
npm install -g serve
serve -s build
```

## 📁 Structure du Projet

```
yin-yang-agency/
├── public/
│   ├── index.html
│   └── images/
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Services.js
│   │   └── Contact.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎯 Fonctionnalités

- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Navigation fluide avec React Router
- ✅ Animations et transitions élégantes
- ✅ Formulaire de contact fonctionnel
- ✅ Cartes de services avec gradients
- ✅ Footer avec liens de navigation et réseaux sociaux
- ✅ Boutons CTA avec effets hover
- ✅ Sections avec espacement généreux
- ✅ Typographie élégante (Playfair Display + Inter)

## 🎨 Caractéristiques de Design

- Boutons arrondis avec ombres douces
- Cartes avec ombres et effets hover
- Gradients de couleurs pour les sections importantes
- Espacement généreux entre les sections
- Design professionnel mais chaleureux et accessible
- Icônes emoji pour une touche moderne

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte à toutes les tailles d'écran:
- Mobile: < 768px
- Tablette: 768px - 1024px
- Desktop: > 1024px

## 🔧 Personnalisation

### Modifier les Couleurs
Éditez `tailwind.config.js` pour changer les couleurs de la marque:

```javascript
theme: {
  extend: {
    colors: {
      orange: '#F7931E',
      blue: '#1B75BB',
      // ... autres couleurs
    }
  }
}
```

### Modifier le Contenu
Les contenus des pages se trouvent dans `src/pages/`:
- `Home.js` - Page d'accueil
- `About.js` - Page à propos
- `Services.js` - Page services
- `Contact.js` - Page contact

## 📧 Contact

Pour toute question ou demande:
- Email: contact@yinyangagency.dz
- Localisation: Alger, Algérie

## 📄 Licence

© 2025 Yin Yang Agency. Tous droits réservés.

---

**Think. Design. Connect.**
