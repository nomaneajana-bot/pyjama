/* eslint-disable no-magic-numbers */
/**
 * Modifiez ce fichier pour changer produit/prix/copie.
 * Gardez `script.js` et `styles.css` tels quels.
 */
window.LANDING_CONFIG = {
  locale: "fr",
  baseUrl: "https://yoursite.com",
  brand: {
    storeName: "Boutique Maroc",
    accent: "#c9798a",
    accent2: "#98a982",
  },
  product: {
    name: "Pantalon Palazzo à bandes",
    kicker: "Nouveau • Exclusivité Maroc",
    headline: "Confort et élégance : le pantalon qu’il vous manquait",
    subheadline:
      "Coupe fluide, taille élastique et poches pratiques. Vous commandez en 2 minutes, on livre partout au Maroc. Vous payez à la réception, sans stress.",
    heroBullets: [
      "Coupe qui met en valeur sans serrer",
      "Taille élastique et poches pour le quotidien",
      "Livré chez vous, vous payez à la réception",
    ],
    heroImage: "assets/pants-noir.png",
    fallbackImage: "assets/product-placeholder.svg",
    imageWidth: 1024,
    imageHeight: 1536,
    price: {
      prefix: "À partir de",
      now: 149,
      was: 199,
      note: "Stock limité • Livraison 24–48 h partout au Maroc",
      deliveryNote: "Paiement à la livraison uniquement — vous ne payez qu’en recevant",
      currency: "DH",
    },
    heroBadges: [
      "Coupe palazzo flatteuse",
      "Taille élastique, toutes morphologies",
      "5 couleurs au choix",
    ],
    miniProof: [
      { icon: "", text: "Tissu doux et fluide au quotidien" },
      { icon: "", text: "Porté et plébiscité au Maroc" },
      { icon: "", text: "On vous appelle pour confirmer votre commande" },
    ],
  },
  trustBar: [
    { icon: "truck", text: "Livraison rapide partout au Maroc" },
    { icon: "cash", text: "Vous payez à la livraison" },
    { icon: "shield", text: "Échange possible selon conditions" },
  ],
  sections: {
    benefitsTitle: "Pourquoi nos clientes en redemandent",
    benefits: [
      {
        icon: "spark",
        title: "Confort toute la journée",
        text: "Taille élastique et coupe large : vous bougez librement, sans être serrée.",
      },
      {
        icon: "bolt",
        title: "Look moderne et élancé",
        text: "La coupe palazzo et les bandes latérales donnent une silhouette chic et actuelle.",
      },
      {
        icon: "badge",
        title: "Pour toutes les occasions",
        text: "Avec ses poches et son style, il va partout : courses, travail, sortie.",
      },
    ],
    beforeAfterTitle: "Choisissez votre couleur",
    beforeAfterCopy:
      "<p class='muted'>Cliquez sur la couleur qui vous plaît. Remplissez le formulaire avec la taille souhaitée. Pour les packs, on valide ensemble par téléphone.</p>",
    labelBefore: "Vert",
    labelAfter: "Rose",
    beforeImage: "assets/pants-vert.png",
    afterImage: "assets/pants-rose.png",
    howTitle: "Commander en 3 étapes",
    howSteps: [
      { title: "Choisissez votre pack, couleur et taille", text: "En quelques clics." },
      { title: "Indiquez vos coordonnées et adresse", text: "On a besoin de votre nom, téléphone, ville et adresse de livraison." },
      { title: "On vous appelle, puis on livre", text: "Confirmation par téléphone, puis livraison chez vous. Vous payez à la réception." },
    ],
    guaranteeTitle: "Achetez en toute sérénité",
    guaranteeText:
      "Vous ne payez qu’à la livraison. Échange de taille possible selon nos conditions. Notre équipe est là pour vous jusqu’à réception du colis.",
    testimonialsTitle: "Ce qu’en disent nos clientes",
    testimonials: [
      {
        name: "Sara — Marrakech",
        stars: 5,
        text: "Confortable et très chic. J’ai pris noir et bleu marine, je les porte tout le temps.",
      },
      {
        name: "Hamza — Tanger",
        stars: 5,
        text: "Offert à ma femme : elle adore la taille élastique et les poches. Livraison nickel.",
      },
      {
        name: "Amina — Casablanca",
        stars: 5,
        text: "Livraison rapide, service au top. Je reprends une autre couleur sans hésiter.",
      },
    ],
    testimonialsRight: [
      {
        name: "Laila — Rabat",
        stars: 5,
        text: "Parfait pour le bureau. Léger, confortable, et la livraison était ultra-rapide.",
      },
      {
        name: "Karim — Fès",
        stars: 5,
        text: "Ma mère en voulait un, elle l’a reçu en 48 h. Elle est ravie, merci !",
      },
      {
        name: "Yasmine — Agadir",
        stars: 5,
        text: "Qualité top, coupe impeccable. Je recommande à toutes.",
      },
    ],
    countdownLabel: "Plus que",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Quelles tailles proposez-vous ?",
        a: "S, M, L, XL et XXL. Indiquez votre choix dans le formulaire. En cas de doute, on vous guide par téléphone.",
      },
      {
        q: "Quand sera livrée ma commande ?",
        a: "Sous 24 à 48 h selon votre ville et le stock. On vous confirme le créneau par téléphone.",
      },
      {
        q: "Puis-je échanger si la taille ne va pas ?",
        a: "Oui. Contactez-nous rapidement après réception et on vous indique la marche à suivre selon nos conditions.",
      },
    ],
    productDetails: [],
    orderTitle: "Passez commande — à partir de 149 DH",
    orderSubtitle:
      "Choisissez votre pack, couleur et taille, puis remplissez le formulaire. Vous recevrez un appel pour confirmer avant l’envoi.",
    fineprint:
      "En validant, vous acceptez d’être contacté(e) pour confirmer votre commande. Les couleurs peuvent légèrement varier selon l’écran.",
    footerNote:
      "Commande rapide. Livraison partout au Maroc. Paiement à la réception.",
    policyHtml:
      "<p>Nous utilisons uniquement les informations nécessaires à votre commande : nom, téléphone, ville et adresse.</p><p>Ces données servent à vous contacter, confirmer la commande et assurer la livraison. Elles restent confidentielles.</p>",
  },
  order: {
    ctaLabel: "Je commande",
    contact: {
      whatsappNumber: "212698738346",
      whatsappLabel: "Commander sur WhatsApp",
      phone: "0698738346",
      displayPhone: "+212 6 98 73 83 46",
    },
    options: {
      colors: [
        { label: "Noir", image: "assets/pants-noir.png" },
        { label: "Bleu marine", image: "assets/pants-marine.png" },
        { label: "Vert", image: "assets/pants-vert.png" },
        { label: "Rose", image: "assets/pants-rose.png" },
        { label: "Marron", image: "assets/pants-marron.png" },
      ],
      sizes: ["S", "M", "L", "XL", "XXL"],
    },
    orderFormIntro: "",
    packs: [
      {
        id: "single",
        title: "1 pantalon",
        note: "Une couleur, une taille",
        price: 149,
        compareAt: 199,
        image: "assets/pants-noir.png",
        tag: "",
      },
      {
        id: "double",
        title: "2 pantalons",
        note: "Le plus choisi — bonne affaire",
        price: 269,
        compareAt: 398,
        image: "assets/pants-noir.png",
        tag: "Meilleur choix",
      },
      {
        id: "triple",
        title: "3 pantalons",
        note: "Le maxi rapport qualité-prix",
        price: 369,
        compareAt: 597,
        image: "assets/pants-noir.png",
        tag: "Économie",
      },
    ],
  },
  countdown: {
    hours: 2,
  },
  legal: {
    year: new Date().getFullYear(),
    companyLine: "© {year} {store}. Tous droits réservés.",
    disclaimerLine:
      "Images à titre indicatif. Les couleurs peuvent légèrement varier.",
  },
  copyAr: {
    orderTitle: "المرجو ملئ الاستمارة لاتمام الطلب",
    orderSubtitle: "اختر الحزمة واللون والمقاس، ثم املأ النموذج",
    ctaLabel: "أطلب الان — الدفع عند التوصيل",
    fieldName: "ضع اسمك",
    fieldPhone: "ضع رقم هاتفك",
    fieldCity: "ضع مدينتك",
    fieldAddress: "ضع عنوانك",
    fieldColor: "اللون",
    fieldSize: "المقاس",
    fieldPrice: "السعر",
    submitBtn: "أطلب الان — الدفع عند التوصيل",
    packLabel: "قطعة",
    packLabelPlural: "قطع",
    total: "المجموع",
    delivery: "التوصيل",
    free: "مجاني",
  },
};
