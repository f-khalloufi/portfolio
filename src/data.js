// Contenu du portfolio : modifie ce fichier pour mettre à jour le site.

export const profile = {
  name: 'Fares Khalloufi',
  role: 'Développeur web full-stack',
  tagline:
    "Je conçois des sites et des applications web modernes, du front-end au back-end, avec React, React Native et Node.",
  about: [
    "Passionné par le développement web, je construis des projets complets : interfaces soignées, API, bases de données et déploiement.",
    "J'aime aussi intégrer l'IA dans mes applications, comme avec mon chatbot propulsé par l'API Claude.",
  ],
  github: 'https://github.com/f-khalloufi',
  email: 'khalloufi.fares@gmail.com',
}

export const projects = [
  {
    title: 'Denar — boutique e-commerce',
    description:
      "Boutique en ligne de portefeuilles et de puffs : catalogue par catégories, choix de la couleur, panier, paiement, et espace admin pour ajouter ou supprimer des produits.",
    tags: ['React', 'React Native', 'Node.js', 'MySQL', 'Vercel'],
    demo: 'https://denar-beta.vercel.app',
    code: 'https://github.com/f-khalloufi/denar',
  },
  {
    title: 'Chatbot IA',
    description:
      "Assistant conversationnel avec une interface en bulles, pensée pour le mobile, propulsé par l'API Claude.",
    tags: ['JavaScript', 'HTML/CSS', 'API Claude'],
    demo: null,
    code: null,
  },
  {
    title: 'Ce portfolio',
    description: "Site personnel en une page, construit avec React et Vite, au style éditeur de code.",
    tags: ['React', 'Vite', 'CSS'],
    demo: null,
    code: 'https://github.com/f-khalloufi/portfolio',
  },
]

export const skills = {
  'Front-end': ['HTML', 'CSS', 'JavaScript', 'React', 'React Native'],
  'Back-end': ['Node.js', 'API REST', 'MySQL'],
  Outils: ['Git & GitHub', 'Vite', 'Vercel', 'API Claude'],
}
