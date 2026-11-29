// Contenu du site « Emiliano store ».
// Modifier ce fichier ne change QUE le site Emiliano store.
export const emiliano = {
  slug: "emiliano",
  name: "Emiliano store",
  theme: "indigo", // orange, white ou indigo
  whatsappText: "Bonjour, je souhaite avoir plus d’informations sur Emiliano store.",

  // Texte de l’accueil
  hero: {
    eyebrow: "Marketing digital",
    title: "Apprends à vendre en ligne, étape par étape",
    lead: "Des guides et des packs pratiques pour lancer tes publicités, vendre sur WhatsApp et Facebook et développer ton activité.",
    cta: "Voir les produits",
    ctaTarget: "products", // le bouton de l’accueil descend vers la grille des produits
    note: "4 produits numériques · à partir de 1 500 FCFA",
  },

  productsTitle: "Nos guides et packs",
  productsText: "Choisis celui qui correspond à ton projet.",

  // Liste des produits. Pour en ajouter un : copie un bloc { ... }, colle-le à la suite, puis change les textes.
  // Lien direct : sur Chariow, copie le lien de la page du produit et colle-le dans url.
  // Image de couverture : mets le fichier dans public/covers/ puis écris par exemple cover: "/covers/emiliano-1.jpg"
  products: [
    {
      id: "facebook-ads",
      title: "Facebook Ads",
      description: "Un guide pour lancer ta première publicité sur Facebook.",
      price: "5 000 FCFA",
      url: "https://npowlihe.mychariow.co",
      cover: "",
      badge: "", // facultatif, ex. "Nouveau"
      featured: true, // le produit montré en vitrine dans l’accueil
    },
    {
      id: "vendre-whatsapp-facebook",
      title: "Vendre sur WhatsApp et Facebook",
      description: "Un guide pour vendre tes produits ou services grâce à WhatsApp et Facebook.",
      price: "3 000 FCFA",
      url: "https://npowlihe.mychariow.co",
      cover: "",
      badge: "",
    },
    {
      id: "pack-100-prompts-ia",
      title: "Pack 100 Prompts IA pour étudiants",
      description: "100 prompts prêts à copier pour utiliser l’IA dans tes études.",
      price: "1 500 FCFA",
      url: "https://npowlihe.mychariow.co",
      cover: "",
      badge: "",
    },
    {
      id: "pack-gmb-chr",
      title: "Pack GMB CHR : doublez vos avis",
      description: "Un pack pour développer vos avis clients sur Google, pensé pour les cafés, hôtels et restaurants.",
      price: "10 000 FCFA",
      url: "https://npowlihe.mychariow.co",
      cover: "",
      badge: "",
    },
  ],

  // Sections facultatives : supprime un bloc pour le retirer du site
  final: {
    title: "Prêt à te lancer ?",
    text: "Choisis le guide qui correspond à ton projet.",
    cta: "Voir les produits",
  },
};
