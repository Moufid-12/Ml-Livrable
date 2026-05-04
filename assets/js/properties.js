/**
 * Catalogue des annonces — utilisé par details-articles.html et reservation.html.
 *
 * Pour ajouter une annonce : ajouter une entrée dans l'objet ci-dessous,
 * puis ajouter un lien `<a href="details-articles.html?ref=NOUVEAU_REF">Détail</a>`
 * dans index.html.
 */
window.PROPERTIES = {
  apt1: {
    title: "Appartement meublé",
    ref: "Ref 229",
    status: "À louer",
    tag: "Journée portes ouvertes",
    price: "450 000 FCFA / mois",
    beds: "4 lits",
    baths: "3 salles de bain",
    area: "1200 pieds carrés",
    thumb: "assets/images/apt1.jpeg",
    highlights: [
      "assets/images/apt3.jpeg",
      "assets/images/apt2.jpeg"
    ],
    specs: {
      surface: "140 m²",
      terrain: "1900 m²",
      pieces: "5 pièces",
      chambres: "2 chambres",
      sallesBain: "1 salle de bain",
      salleEau: "Salle d'eau",
      chauffage: "Bois",
      exposition: "Exposition Sud"
    },
    options: ["Jardin", "Cheminée", "Parking"],
    gallery: [
      "assets/images/apt3.jpeg",
      "assets/images/apt4.jpeg",
      "assets/images/apt5.jpeg",
      "assets/images/6.jpeg",
      "assets/images/7.jpeg",
      "assets/images/8.jpeg",
      "assets/images/9.jpeg",
      "assets/images/10.jpeg",
      "assets/images/11.jpeg",
      "assets/images/12.jpeg",
      "assets/images/13.jpeg"
    ]
  },
  app2: {
    title: "Appartement meublé",
    ref: "Ref 19",
    status: "À vendre",
    tag: "Journée portes ouvertes",
    price: "45 000 000 FCFA",
    beds: "4 lits",
    baths: "3 salles de bain",
    area: "1200 pieds carrés",
    thumb: "assets/images/app2.png",
    highlights: [
      "assets/images/g3.jpg",
      "assets/images/g4.jpg"
    ],
    specs: {
      surface: "120 m²",
      terrain: "1500 m²",
      pieces: "4 pièces",
      chambres: "3 chambres",
      sallesBain: "2 salles de bain",
      exposition: "Exposition Est"
    },
    options: ["Garage", "Terrasse", "Sécurité"],
    gallery: [
      "assets/images/g1.jpg",
      "assets/images/g2.jpg",
      "assets/images/g3.jpg",
      "assets/images/g4.jpg",
      "assets/images/g5.jpg"
    ]
  },
  app3: {
    title: "Plan architectural",
    ref: "Ref 129",
    status: "À vendre",
    tag: "En construction",
    price: "Sur devis",
    beds: "—",
    baths: "—",
    area: "—",
    thumb: "assets/images/app3.jpg",
    highlights: [
      "assets/images/g6.jpg",
      "assets/images/g7.jpg"
    ],
    specs: {
      surface: "200 m²",
      terrain: "2500 m²",
      pieces: "6 pièces",
      chambres: "4 chambres",
      sallesBain: "3 salles de bain"
    },
    options: ["Plan personnalisable", "Étude technique incluse", "Suivi de chantier"],
    gallery: [
      "assets/images/g6.jpg",
      "assets/images/g7.jpg",
      "assets/images/g8.jpg",
      "assets/images/g9.jpg"
    ]
  }
};
