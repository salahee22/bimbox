# 📚 Bibliothèque Harouz - BIMBOX

Site web officiel de la **Bibliothèque Harouz - BIMBOX**, librairie & papeterie à Chéraga, Alger.

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🏗️ Structure du projet

```
bimbox/
├── app/
│   ├── layout.js          # Layout racine (Navbar + Footer)
│   ├── page.js            # Page d'accueil
│   ├── globals.css        # Styles globaux + animations
│   ├── catalog/
│   │   └── page.js        # Catalogue avec filtres
│   ├── services/
│   │   └── page.js        # Services & tarifs
│   ├── about/
│   │   └── page.js        # À propos
│   └── contact/
│       └── page.js        # Contact + formulaire
├── components/
│   ├── Navbar.js          # Navigation responsive
│   ├── Hero.js            # Section hero animée
│   ├── Categories.js      # Grille des catégories
│   ├── FeaturedProducts.js # Produits populaires
│   ├── ServicesPreview.js  # Aperçu des services
│   ├── InfoSection.js     # Horaires & coordonnées
│   ├── Footer.js          # Pied de page complet
│   ├── ContactForm.js     # Formulaire de contact
│   └── WhatsAppButton.js  # Bouton WhatsApp flottant
├── data/
│   └── products.js        # Données produits & services
├── public/
│   └── images/            # Images statiques
├── tailwind.config.js
├── next.config.js
└── jsconfig.json
```

## 🎨 Design

- **Couleurs** : Bleu (#2563eb), Orange (#f97316), Ambre (#f59e0b), Blanc
- **Typographie** : Segoe UI (system font)
- **Animations** : Fade-in, slide-up, float
- **Responsive** : Mobile, Tablet, Desktop

## 📱 Fonctionnalités

- ✅ Page d'accueil avec Hero animé
- ✅ Catalogue avec recherche et filtres
- ✅ Page services avec tarifs
- ✅ Page à propos
- ✅ Page contact avec formulaire
- ✅ Bouton WhatsApp flottant
- ✅ Navbar responsive (mobile/desktop)
- ✅ Footer complet
- ✅ SEO optimisé
- ✅ Icônes Lucide React

## 🛠️ Technologies

- **Framework** : Next.js 14 (App Router)
- **Langage** : JavaScript
- **Style** : Tailwind CSS
- **Icônes** : Lucide React

## 📞 Informations Boutique

- **Adresse** : Chéraga, Alger, Algérie
- **Téléphone** : 05.56.80.93.47
- **Horaires** : 08h00 – 23h30 · Tous les jours

## 🔧 Personnalisation

Pour modifier les produits ou les tarifs, éditez le fichier `data/products.js`.

Pour changer les couleurs, éditez `tailwind.config.js` et les variables CSS dans `globals.css`.
