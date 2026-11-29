// Contenu du site « Glow Naturel ».
// Modifier ce fichier ne change QUE le site Glow Naturel.
export const glow = {
  slug: "glow",
  name: "Glow Naturel",
  theme: "white", // orange, white, indigo ou wine (bordeaux et or)
  coverRatio: "1 / 1", // forme des couvertures : carrées
  whatsappText: "Bonjour, je souhaite avoir plus d’informations sur Glow en 30 jours.",

  // Texte de l’accueil (il présente le produit marqué « featured »)
  hero: {
    eyebrow: "Ebook · Guide pratique",
    title: "Glow en 30 jours",
    lead: "Une routine simple pour ta peau, tes cheveux et ton sommeil : un petit geste par jour, pendant 30 jours.",
    cta: "Acheter le guide",
    note: "PDF lisible sur téléphone · Téléchargement immédiat",
  },

  productsTitle: "Tous les produits",
  productsText: "Commence par le mini-guide gratuit, ou passe directement au programme complet.",

  // Liste des produits. Pour en ajouter un : copie un bloc { ... }, colle-le à la suite, puis change les textes.
  // Image de couverture : mets le fichier dans public/covers/ puis écris par exemple cover: "/covers/mon-image.jpg"
  products: [
    {
      id: "routine-peau-4-jours",
      title: "Ta routine peau en 4 jours",
      description: "Mini-guide gratuit : nettoyer, hydrater, protéger. Un seul geste par jour, une version de 2 minutes et une fiche à remplir.",
      price: "Gratuit",
      url: "https://pusgfhxt.mychariow.com/prd_e9yeorbt",
      cover: "/covers/glow-mini-guide.jpg",
      badge: "",
    },
    {
      id: "glow-en-30-jours",
      title: "Glow en 30 jours",
      description: "Le programme complet : une routine pour ta peau, tes cheveux et ton sommeil, avec un petit geste par jour.",
      price: "", // ← écris le prix ici, par exemple "9 000 FCFA"
      url: "https://pusgfhxt.mychariow.com/prd_po32pasp",
      cover: "/covers/glow-30-jours.jpg",
      badge: "Programme complet",
      featured: true, // le produit mis en avant dans l’accueil
    },
    {
      id: "glow-50-recettes",
      title: "Glow Naturel : 50 recettes naturelles",
      description: "Un guide de 50 recettes simples pour prendre soin de toi au naturel.",
      price: "3 500 FCFA",
      url: "https://pusgfhxt.mychariow.com",
      cover: "",
      badge: "",
    },
  ],

  // Sections facultatives : supprime un bloc pour le retirer du site
  features: {
    title: "Ce que tu trouveras dans Glow en 30 jours",
    text: "Un programme simple : un petit geste par jour, pendant 30 jours.",
    items: [
      { title: "Une routine peau simple", text: "Des gestes faciles à suivre pour prendre soin de ta peau, sans te compliquer la vie." },
      { title: "Des cheveux mieux soignés", text: "Des habitudes pour prendre soin de tes cheveux au quotidien." },
      { title: "Un sommeil plus régulier", text: "Des petits rituels pour t’aider à retrouver un rythme de sommeil plus régulier." },
    ],
  },

  final: {
    title: "Un petit geste par jour, pendant 30 jours",
    text: "Commence par le mini-guide gratuit ou passe directement au programme complet.",
    cta: "Acheter le guide",
  },
};
