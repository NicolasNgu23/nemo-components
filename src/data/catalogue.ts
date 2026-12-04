export const registryUrl = 'https://nemo-components.vercel.app/r'

export const catalogue = {
  title: 'Nemo Components',
  intro:
    'Les composants animés repérés sur les plus beaux sites, refaits par Nemo Studio et installables en une ligne dans un projet React et Tailwind.',
  installHint: 'Dans un projet déjà configuré avec shadcn',
  copyLabel: 'Copier la commande',
  copiedLabel: 'Copié',
  inspiredBy: 'Inspiré de',
  ownWork: 'Création Nemo Studio, sans site d’origine.',
  measuredValues: 'Valeurs mesurées',
  backLabel: 'Tous les composants',
  notFound: 'Ce composant n’existe pas (encore).',
  footer:
    'Une boutique de Nemo Studio. Les effets sont refaits, aucun code des sites d’origine n’est copié.',
}

export type CatalogueItem = {
  name: string
  title: string
  description: string
  tags: string[]
  /** Absent pour une création maison. */
  origin?: { label: string; url: string }
  values: string[]
}

export const items: CatalogueItem[] = [
  {
    name: 'stacked-cards',
    title: 'Cartes empilées',
    description:
      'Des étapes en cartes qui se collent les unes sur les autres pendant le défilement. Celle du dessous rétrécit d’un cran, une barre de tirets montre l’étape.',
    tags: ['Défilement', 'Cartes', 'Sticky'],
    origin: { label: 'mowa.studio, « So arbeiten wir »', url: 'https://mowa.studio/leistungen' },
    values: [
      'Chaque carte se colle 1,25 rem plus bas que la précédente, à partir de 6 rem.',
      'La carte recouverte rétrécit de 3 % par carte posée dessus, origine en haut.',
      'Numéro bleu au survol, 300 ms.',
      'Sans animation si l’appareil les désactive.',
    ],
  },
  {
    name: 'reveal-words',
    title: 'Mots qui montent',
    description:
      'Un titre dont chaque mot sort de sous sa ligne, l’un après l’autre, quand il arrive à l’écran.',
    tags: ['Texte', 'Apparition'],
    origin: { label: 'cuberto.com', url: 'https://cuberto.com/' },
    values: [
      'Chaque mot monte de 110 % de sa hauteur en 900 ms, courbe cubic-bezier(0.22, 1, 0.36, 1).',
      'Délai qui ralentit, 600 × (1 − e^(−rang / 8)) ms.',
      'Déclenché quand 30 % du titre est visible, une seule fois.',
    ],
  },
  {
    name: 'rising-wordmark',
    title: 'Nom qui se lève',
    description:
      'Un mot sur toute la largeur. Les lettres montent dans un ordre tiré au hasard à chaque passage, le point grossit ensuite, et une lettre survolée rebondit.',
    tags: ['Texte', 'Pied de page', 'Survol'],
    origin: { label: 'noth.in, pied de page', url: 'https://www.noth.in/works' },
    values: [
      'Lettres de 120 % à 0 en 1 200 ms, power4.inOut, 30 ms entre deux lettres, départ à 200 ms.',
      'Point de 0 à 1 en 600 ms avec dépassement (back.out), à 1 200 ms.',
      'Survol, échelle 0,05 puis retour en elastic.out(1, 0.8) sur 2 400 ms.',
      'Rejoué à chaque passage, nouvel ordre à chaque fois.',
    ],
  },
  {
    name: 'service-list',
    title: 'Liste de services',
    description:
      'Une liste numérotée de services. Chaque ligne monte en apparaissant au défilement, et au survol un disque de couleur grandit depuis le point d’entrée du pointeur puis se rétracte vers son point de sortie.',
    tags: ['Survol', 'Défilement', 'Liste'],
    origin: { label: 'mowa.studio, liste « Leistungen »', url: 'https://mowa.studio/leistungen' },
    values: [
      'Disque centré sur le point d’entrée, rayon jusqu’au coin le plus éloigné, de 0 à 1 en 750 ms, cubic-bezier(0.22, 1, 0.36, 1).',
      'À la sortie, le centre passe au point de sortie et le disque s’y rétracte avec la même courbe.',
      'Titre décalé de 16 px et flèche tournée de 45° en 600 ms, même courbe. Texte et étiquettes plus lisibles en 400 ms.',
      'Apparition liée au défilement, 40 px et opacité, de l’entrée de la ligne à 60 % de cette entrée, linéaire (CSS ViewTimeline).',
      'Réglages : fillDuration pour la vitesse du disque, reveal="accordion" pour déplier chaque ligne au défilement comme l’accordéon de Cuberto.',
    ],
  },
  {
    name: 'scroll-accordion',
    title: 'Accordéon au défilement',
    description:
      'Des services en cartes qui s’ouvrent une à une au défilement. Chaque carte grandit, passe du clair au foncé et dévoile son texte au rythme de sa remontée dans l’écran.',
    tags: ['Défilement', 'Cartes', 'Accordéon'],
    origin: { label: 'cuberto.com, section des services', url: 'https://cuberto.com/' },
    values: [
      'Ouverture en ligne droite avec le défilement, du haut de la carte à 70 % de l’écran jusqu’à 42 %.',
      'Fond, couleur du texte et numéro (opacité 0,2 à 0,5) en power1.out sur la même plage.',
      'Décor qui apparaît en ligne droite, texte et bouton invisibles jusqu’à 40 % puis en power1.out.',
      'La première carte est toujours ouverte. Tout est ouvert si l’appareil désactive les animations.',
    ],
  },
  {
    name: 'logo-grid',
    title: 'Grille de logos',
    description:
      'Une section « ils nous font confiance » en grille. Le titre monte mot à mot, puis chaque ligne de logos apparaît en fondu en entrant à l’écran, de gauche à droite.',
    tags: ['Apparition', 'Logos', 'Grille'],
    origin: { label: 'cuberto.com, section des marques clientes', url: 'https://cuberto.com/' },
    values: [
      'Mots du titre qui montent de 120 % à 0 en 1,5 s, courbe expo.out, 150 ms d’écart entre deux mots.',
      'Logos en fondu de 0 à 1 en 1,9 s, courbe power1.out, dès que leur ligne entre à l’écran.',
      'Dans une ligne, 100 ms d’écart d’une colonne à la suivante.',
      'Grille de 4 colonnes, 2 sur téléphone. Tout est visible si l’appareil désactive les animations.',
    ],
  },
  {
    name: 'testimonial-pile',
    title: 'Tas de témoignages',
    description:
      'Des témoignages en cartes posées en tas, penchées et qui se chevauchent. Au survol, toutes les cartes se redressent et se rangent en grille pour se lire.',
    tags: ['Survol', 'Cartes', 'Témoignages'],
    origin: {
      label: 'cuberto.com, section « Trusted by our clients »',
      url: 'https://cuberto.com/',
    },
    values: [
      'Au repos, chaque carte est décalée vers le centre et penchée de 0 à 20 degrés, la carte du milieu reste droite et passe dessous.',
      'Au survol du tas, toutes les cartes reviennent en grille en 1 s, courbe cubic-bezier(0.25, 1, 0.5, 1), et repartent pareil.',
      'Titre qui monte mot à mot, 150 ms d’écart, expo.out en 1,5 s.',
      'Grille rangée d’office sur écran tactile et si l’appareil désactive les animations.',
    ],
  },
  {
    name: 'project-list',
    title: 'Liste de projets',
    description:
      'Les réalisations en liste, titre, client, année et numéro. Les traits s’ouvrent depuis le centre, puis les textes montent. Au survol, les autres lignes s’effacent et le visuel du projet apparaît derrière.',
    tags: ['Survol', 'Liste', 'Réalisations'],
    origin: { label: 'podium.global, vue liste des projets', url: 'https://podium.global/' },
    values: [
      'Points des traits qui apparaissent en 140 ms, puis trait qui s’étire depuis le centre et points qui s’écartent vers les bords en 580 ms, power2.inOut, 60 ms plus tard.',
      'Textes qui montent de 110 % à 0 en 460 ms, power3.out, à 580 ms.',
      'Au survol, les autres lignes et leurs traits passent à 0,2 d’opacité en 480 ms, expo.out.',
      'Visuel du projet en fondu en 580 ms et qui se pose de 1,015 à 1 en 1,05 s, expo.out.',
    ],
  },
  {
    name: 'curved-carousel',
    title: 'Carrousel courbé',
    description:
      'Un carrousel plein écran pour mettre des projets à la une. Les visuels sont bombés sur un cylindre vu de l’intérieur et défilent seuls toutes les 6 s, la couleur de fond et le titre changent avec eux. Flèches, vignettes et glisser à la souris.',
    tags: ['Carrousel', '3D', 'Défilement automatique'],
    origin: {
      label: 'apechain.com, bloc « Hot games » (enregistrement d’écran)',
      url: 'https://apechain.com/',
    },
    values: [
      'Défilement automatique toutes les 6 s, la barre de la vignette active se remplit en 5 s après la rotation. Arrêt pendant un glisser ou quand le clavier est dans le carrousel.',
      'Au changement, fond et titre changent tout de suite, les cartes tournent en 1,4 s, courbe expo.out (90 % du trajet en 0,45 s).',
      'Chaque visuel est découpé en 20 bandes posées sur le cylindre, ce qui le bombe sans WebGL. 40 degrés entre deux cartes, l’ensemble penché de 3 degrés.',
      'Un glisser au-delà d’une demi-carte ou un coup sec change de carte, jamais plus d’une à la fois.',
    ],
  },
  {
    name: 'odometer-counter',
    title: 'Compteur à rouleaux',
    description:
      'Un chiffre clé qui monte jusqu’à sa valeur quand il arrive à l’écran. Chaque chiffre défile sur un rouleau, avec séparateur de milliers, et se floute selon sa vitesse.',
    tags: ['Chiffres', 'Apparition', 'Flou'],
    origin: {
      label: 'Démo Framer, compteur « Separator + Motion Blur »',
      url: 'https://incomparable-customer-779271.framer.app/',
    },
    values: [
      'Une colonne par chiffre, dix chiffres empilés et masqués, décalés de −5 à 5 hauteurs pour que le rouleau boucle.',
      'Retenue de compteur kilométrique, une colonne ne tourne que pendant le passage de 9 à 0 de celle de droite.',
      'Flou vertical proportionnel à la vitesse de chaque colonne, plafonné à 5 px, nul à l’arrêt.',
      'Montée en 2,6 s, courbe expo.out, déclenchée une fois quand 30 % du nombre est visible. Valeur finale directe si l’appareil désactive les animations.',
    ],
  },
  {
    name: 'slim-scrollbar',
    title: 'Barre de défilement fine',
    description:
      'Un cadre qui défile avec sa propre barre, un trait bleu de 2 px collé au bord droit. Le trait garde la taille de la part visible, suit le contenu sans retard et se laisse attraper.',
    tags: ['Défilement', 'Barre', 'Glisser'],
    origin: {
      label: 'Framer Marketplace, « Custom Scroll Bar » d’Andreas Vasiliou',
      url: 'https://www.framer.com/marketplace/components/custom-scroll-bar/',
    },
    values: [
      'Trait de 2 px aux bouts arrondis, à 5 px du bord droit, halo bleu de 4 px.',
      'Piste en retrait de 14 px en haut et en bas, curseur à la taille de la part visible (environ un tiers pour trois écrans de contenu).',
      'Position liée au défilement, sans lissage ni retard.',
      'Quand le trackpad tire au-delà du bord, le trait se tasse de 25 % du dépassement contre ce bord.',
      'Barre native masquée, défilement au clavier et à la molette conservé. Rien n’est animé en dehors du défilement lui-même.',
    ],
  },
  {
    name: 'orbit-testimonials',
    title: 'Avis en orbite',
    description:
      'Des avis clients posés sur un grand arc. L’avis actif trône en haut, flèches, clic sur un visage ou flèches du clavier font tourner tout l’arc d’un cran. Chaque avis a sa couleur, qui teinte le halo, le badge de résultat et le trait entre les flèches, et sa citation apparaît mot à mot.',
    tags: ['Avis', 'Carrousel', 'Arc'],
    origin: {
      label: 'Composant de témoignages Framer (enregistrement d’écran)',
      url: 'https://www.framer.com/marketplace/',
    },
    values: [
      'Douze visages sur un cercle de rayon 46 % de la largeur, le premier voisin à 29 degrés du sommet pour loger les flèches, puis un tous les 13 degrés.',
      'Rotation de l’arc en 500 ms, courbe cubic-bezier(0.22, 1, 0.36, 1), le visage actif passe de 56 % à 100 % de sa taille.',
      'Visages du bas de l’arc à 45 % puis 0 d’opacité, nom en bulle noire au survol.',
      'Citation mot à mot, flou de 6 px et 4 px de montée qui disparaissent en 500 ms, 35 ms entre deux mots. Halo de couleur en fondu sur 700 ms.',
    ],
  },
  {
    name: 'blooming-logo',
    title: 'Logo qui éclot',
    description:
      'Une intro de marque. Six points s’allument en spirale et tournent en anneau, se referment en un petit hexagone qui éclot en symbole, puis le symbole glisse sur le côté en découvrant le nom de dessous.',
    tags: ['Logo', 'Intro', 'Apparition'],
    origin: {
      label: 'Concept d’animation de logo sur Dribbble (vidéo)',
      url: 'https://dribbble.com/shots/21478632-OpenAI-Logo-Animation-Concept',
    },
    values: [
      'Anneau ouvert en 500 ms (easeOutCubic) jusqu’à 0,82 fois la largeur du symbole, points de 0,35 fois, lancés tous les 78 ms, 500 ms en easeOutQuad.',
      'Rotation horaire qui ralentit de 155 à 96 degrés par seconde, le dernier point reste 19 % plus gros.',
      'Fermeture en 550 ms vers un hexagone plein, qui gonfle 200 ms puis éclot en 380 ms, cubic-bezier(0, 0, 0, 1), en se dépliant d’un tiers de tour.',
      'Glissement du symbole et du nom en miroir sur 1 380 ms, cubic-bezier(0.6, 0, 0, 1), le nom masqué tant qu’il est sous le symbole. 5,2 s en tout.',
    ],
  },
  {
    name: 'stat-swap',
    title: 'Chiffres qui se relaient',
    description:
      'Une scène qui reste collée en haut de l’écran. Le titre monte ligne à ligne, puis des groupes de chiffres se relaient à droite : un trait se dessine, l’intitulé et la valeur sortent de sous leur ligne, puis un fondu passe au groupe suivant.',
    tags: ['Défilement', 'Chiffres', 'Sticky'],
    origin: {
      label: 'polpharmabiologics.com, section « What we do »',
      url: 'https://www.polpharmabiologics.com/',
    },
    values: [
      'Tout suit le défilement sans lissage, à l’aller comme au retour. Durées en hauteurs d’écran défilées.',
      'Surtitre puis lignes du titre qui montent de 110 % en power4.out sur 0,52 écran, 0,0625 écran d’écart.',
      'Trait de chaque chiffre en scaleX de 0 à 1, power3.out sur 0,65 écran, 0,063 écran d’écart entre chiffres.',
      'Intitulé 0,2 écran puis valeur 0,262 écran après le trait, montée de 110 % en power4.out sur 0,52 écran, 0,131 écran d’écart entre chiffres.',
      'Fondu croisé entre groupes en power3.inOut sur 0,23 écran, 1,72 écran d’un groupe au suivant.',
      'Sortie : le titre remonte de 110 % et le dernier groupe s’efface, power3.inOut sur 0,375 écran.',
      'Sans mouvement si l’appareil désactive les animations, seuls les fondus restent.',
    ],
  },
  {
    name: 'celebration-loader',
    title: 'Chargement qui fait la fête',
    description:
      'Une scène de chargement en deux temps. Une illustration, un libellé dont les points s’éteignent et se rallument, et une barre qui avance par paliers. À 100 %, un balayage vert recouvre la barre, l’illustration rétrécit dans un flou, celle de la réussite surgit entourée de confettis et le libellé se réécrit lettre par lettre.',
    tags: ['Chargement', 'Barre de progression', 'Confettis'],
    origin: {
      label: 'dribbble.com, « Loading animation »',
      url: 'https://dribbble.com/shots/25404817-Loading-animation',
    },
    values: [
      'Cycle mesuré de 14,85 s à 30 images par seconde. Barre vide 4,35 s, mi-course jusqu’à 9,9 s, pleine jusqu’à 14,35 s.',
      'Chaque palier remplit la barre en 750 ms, courbe ease-in-out.',
      'Balayage vert de gauche à droite en 550 ms, courbe ease-out cubique, lancé 450 ms après le dernier palier. L’extrémité droite reste carrée.',
      'Illustration qui sort en scale 0,2 et flou 12 px en 140 ms dès le début du balayage, puis celle de la réussite entre de 0,3 à 1,06 puis 1 en 400 ms.',
      'Lettres qui montent de leur ligne de base, 200 ms chacune, 70 ms d’écart au chargement et 45 ms à la réussite.',
      'Points qui s’éteignent puis se rallument de gauche à droite toutes les 1,67 s.',
      'Sortie : la barre se vide par la gauche en 450 ms linéaires, les lettres partent de droite à gauche avec 60 ms d’écart, l’illustration rétrécit en 350 ms.',
      'Sans mouvement si l’appareil désactive les animations, seuls les fondus restent.',
    ],
  },
  {
    name: 'validation-ring',
    title: 'Anneau de validation',
    description:
      'Un anneau qui tourne pendant l’attente, un paiement par exemple. Au résultat, il s’arrête, se referme lentement sans changer de couleur, puis la coche se trace. En cas de refus, il passe au rouge avec une croix et un petit tremblement.',
    tags: ['Chargement', 'Validation', 'SVG'],
    values: [
      'Pendant l’attente, un quart de l’anneau tourne en 720 ms, linéaire.',
      'Fermeture en 880 ms, courbe cubic-bezier(0.65, 0, 0.35, 1). La couleur ne change qu’en cas de refus.',
      'Coche tracée en 400 ms, cubic-bezier(0.23, 1, 0.32, 1), partie 100 ms avant la fin de la fermeture.',
      'Refus avec tremblement de 360 ms (0, −10, 10, −6, 6, −3, 0 px).',
      'Sans animation si l’appareil les désactive, l’état final s’affiche directement.',
    ],
  },
  {
    name: 'preview-card',
    title: 'Carte d’aperçu',
    description:
      'Une carte de catalogue cliquable avec un aperçu animé, un titre, une description et des étiquettes. Le fond fonce au survol, la flèche file vers le haut et la carte s’enfonce à l’appui.',
    tags: ['Carte', 'Lien', 'Survol'],
    values: [
      'Fond #f1f2f4 qui passe à #e8e9ec au survol, 200 ms, courbe cubic-bezier(0.4, 0, 0.2, 1).',
      'Appui à scale 0,99, 200 ms.',
      'Flèche décalée de 2 px vers la droite et vers le haut au survol de la carte, 200 ms.',
      'Cadre d’aperçu en 16/10, rayon 16 px dans une carte de 24 px et 28 px de marge.',
      'Effets de survol seulement sur les appareils qui survolent vraiment, sans enfoncement si les animations sont désactivées.',
    ],
  },
  {
    name: 'stack-loop',
    title: 'Pile en boucle',
    description:
      'Des cartes qui montent l’une après l’autre et se posent en pile. Celle du dessous rétrécit d’un cran, une barre de tirets suit l’étape, puis tout s’efface et recommence.',
    tags: ['Boucle', 'Cartes', 'Aperçu'],
    values: [
      'Boucle de 4,8 s pour trois cartes, 1,056 s de plus par carte.',
      'Chaque carte monte de 140 % de sa hauteur en 576 ms, courbe cubic-bezier(0.22, 1, 0.36, 1), puis attend 480 ms.',
      'Chaque carte se pose 10 px sous la précédente et rétrécit de 4 % par carte posée dessus, origine en haut.',
      'Pile complète tenue 1,39 s, puis fondu de 480 ms.',
      'Sans animation si l’appareil les désactive, la pile s’affiche posée.',
    ],
  },
]
