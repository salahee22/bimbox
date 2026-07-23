// ============================================================
// Données des produits et catégories - Bibliothèque Harouz BIMBOX
// ============================================================

export const categories = [
  {
    id: 'livres',
    name: 'Livres',
    nameAr: 'كتب',
    icon: '📚',
    color: 'from-blue-500 to-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    description: 'Romans, sciences, histoire, religion et bien plus',
    subcategories: [
      'Romans', 'Livres d\'histoire', 'Livres scientifiques',
      'Livres religieux', 'Livres pour enfants', 'Annales scolaires',
      'Préparation BAC', 'Préparation BEM', 'Livres du primaire',
      'Dictionnaires', 'Encyclopédies',
    ],
  },
  {
    id: 'scolaire',
    name: 'Articles Scolaires',
    nameAr: 'أدوات مدرسية',
    icon: '✏️',
    color: 'from-orange-400 to-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-700',
    description: 'Tout ce qu\'il faut pour la rentrée scolaire',
    subcategories: [
      'Sacs à dos', 'Stylos', 'Cahiers', 'Crayons',
      'Feutres', 'Règles', 'Trousses', 'Calculatrices',
      'Fournitures diverses',
    ],
  },
  {
    id: 'jouets',
    name: 'Jouets & Cadeaux',
    nameAr: 'ألعاب وهدايا',
    icon: '🎁',
    color: 'from-yellow-400 to-amber-500',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    textColor: 'text-yellow-700',
    description: 'Jouets éducatifs, jeux et idées cadeaux',
    subcategories: [
      'Jouets éducatifs', 'Jeux pour enfants',
      'Cadeaux', 'Souvenirs', 'Articles décoratifs',
    ],
  },
  {
    id: 'bureautique',
    name: 'Bureautiques',
    nameAr: 'مستلزمات مكتبية',
    icon: '🏢',
    color: 'from-blue-600 to-indigo-700',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-700',
    description: 'Papier, classeurs, cartouches et matériel de bureau',
    subcategories: [
      'Papier', 'Classeurs', 'Chemises',
      'Cartouches d\'encre', 'Matériel de bureau',
    ],
  },
];

export const products = [
  // Livres
  { id: 1, name: 'Annales BAC Mathématiques', category: 'livres', subcategory: 'Préparation BAC', price: 450, badge: 'Populaire' },
  { id: 2, name: 'Encyclopédie Junior', category: 'livres', subcategory: 'Encyclopédies', price: 1200, badge: 'Nouveau' },
  { id: 3, name: 'Dictionnaire Français-Arabe', category: 'livres', subcategory: 'Dictionnaires', price: 800 },
  { id: 4, name: 'Annales BEM Toutes Matières', category: 'livres', subcategory: 'Préparation BEM', price: 350, badge: 'Populaire' },
  { id: 5, name: 'Contes pour enfants', category: 'livres', subcategory: 'Livres pour enfants', price: 250 },
  { id: 6, name: 'Histoire de l\'Algérie', category: 'livres', subcategory: 'Livres d\'histoire', price: 600 },
  { id: 7, name: 'Le Coran (format poche)', category: 'livres', subcategory: 'Livres religieux', price: 300 },
  { id: 8, name: 'Physique-Chimie Terminale', category: 'livres', subcategory: 'Préparation BAC', price: 400 },
  // Scolaire
  { id: 9, name: 'Sac à dos renforcé', category: 'scolaire', subcategory: 'Sacs à dos', price: 1500, badge: 'Top Vente' },
  { id: 10, name: 'Trousse garnie complète', category: 'scolaire', subcategory: 'Trousses', price: 600 },
  { id: 11, name: 'Lot de 10 cahiers 200p', category: 'scolaire', subcategory: 'Cahiers', price: 450 },
  { id: 12, name: 'Calculatrice scientifique', category: 'scolaire', subcategory: 'Calculatrices', price: 1200, badge: 'Nouveau' },
  { id: 13, name: 'Set de feutres 24 couleurs', category: 'scolaire', subcategory: 'Feutres', price: 350 },
  { id: 14, name: 'Lot stylos bille x20', category: 'scolaire', subcategory: 'Stylos', price: 200 },
  // Jouets
  { id: 15, name: 'Puzzle éducatif 500 pièces', category: 'jouets', subcategory: 'Jouets éducatifs', price: 800 },
  { id: 16, name: 'Jeu de société famille', category: 'jouets', subcategory: 'Jeux pour enfants', price: 1000 },
  { id: 17, name: 'Coffret cadeau premium', category: 'jouets', subcategory: 'Cadeaux', price: 1500, badge: 'Cadeau' },
  { id: 18, name: 'Globe terrestre lumineux', category: 'jouets', subcategory: 'Jouets éducatifs', price: 2000, badge: 'Nouveau' },
  // Bureautique
  { id: 19, name: 'Ramette papier A4 500f', category: 'bureautique', subcategory: 'Papier', price: 600, badge: 'Populaire' },
  { id: 20, name: 'Classeur à levier A4', category: 'bureautique', subcategory: 'Classeurs', price: 200 },
  { id: 21, name: 'Cartouche imprimante HP', category: 'bureautique', subcategory: 'Cartouches d\'encre', price: 1800 },
  { id: 22, name: 'Lot chemises 50 pièces', category: 'bureautique', subcategory: 'Chemises', price: 350 },
];

export const services = [
  {
    id: 'photocopie',
    name: 'Photocopie',
    nameAr: 'تصوير',
    icon: '📄',
    color: 'from-blue-500 to-blue-700',
    items: [
      { label: 'Noir & Blanc (1 page)', price: '5 DA' },
      { label: 'Noir & Blanc (10-50 pages)', price: '4 DA/page' },
      { label: 'Noir & Blanc (50+ pages)', price: '3 DA/page' },
      { label: 'Couleur (1 page)', price: '20 DA' },
      { label: 'Couleur (recto-verso)', price: '35 DA' },
    ],
    description: 'Photocopie rapide, nette et abordable. Format A4 et A3 disponibles.',
  },
  {
    id: 'impression',
    name: 'Impression',
    nameAr: 'طباعة',
    icon: '🖨️',
    color: 'from-orange-500 to-orange-700',
    items: [
      { label: 'Impression N&B (1 page)', price: '10 DA' },
      { label: 'Impression N&B (10+ pages)', price: '8 DA/page' },
      { label: 'Impression Couleur (1 page)', price: '30 DA' },
      { label: 'Impression Couleur (10+ pages)', price: '25 DA/page' },
      { label: 'Impression recto-verso', price: '+5 DA/page' },
    ],
    description: 'Impression haute qualité depuis USB, email ou Google Drive.',
  },
  {
    id: 'reliure',
    name: 'Reliure',
    nameAr: 'تجليد',
    icon: '📋',
    color: 'from-amber-400 to-amber-600',
    items: [
      { label: 'Reliure spirale A4', price: '100 DA' },
      { label: 'Reliure thermique', price: '150 DA' },
      { label: 'Couverture plastifiée', price: '50 DA' },
      { label: 'Reliure dos carré collé', price: '200 DA' },
    ],
    description: 'Reliure professionnelle pour mémoires, rapports et documents importants.',
  },
  {
    id: 'scan',
    name: 'Scan',
    nameAr: 'مسح ضوئي',
    icon: '🔍',
    color: 'from-indigo-500 to-indigo-700',
    items: [
      { label: 'Scan (1 page)', price: '20 DA' },
      { label: 'Scan (5-10 pages)', price: '15 DA/page' },
      { label: 'Scan haute résolution', price: '30 DA/page' },
      { label: 'Envoi par email', price: 'Gratuit' },
    ],
    description: 'Numérisation de documents, photos et cartes d\'identité.',
  },
];
