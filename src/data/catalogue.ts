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
  scrollHint: 'Scrollez dans l’encadré pour jouer la démo du début à la fin.',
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
  /** La démo se joue au défilement : elle s'affiche dans un encadré qui scrolle tout seul. */
  scrollDemo?: boolean
}

export const items: CatalogueItem[] = [
  {
    name: 'stacked-cards',
    scrollDemo: true,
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
    scrollDemo: true,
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
    scrollDemo: true,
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
    scrollDemo: true,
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
  {
    name: 'marquee-word',
    title: 'Mot qui défile',
    description:
      'Un mot qui défile en boucle dans sa propre largeur, entre deux parenthèses qui restent en place. Idéal au bout d’un grand titre.',
    tags: ['Texte', 'Boucle', 'Titre'],
    origin: { label: 'premotio.com, titre d’accueil', url: 'https://premotio.com/' },
    values: [
      'Le mot est posé deux fois, la piste glisse de −50 % en 3 s, linéaire, en boucle.',
      '0,25 em d’espace après chaque mot, découpe à la largeur du mot.',
      'Animation coupée si l’appareil les désactive.',
    ],
  },
  {
    name: 'ride-heading',
    scrollDemo: true,
    title: 'Titre qui traverse',
    description:
      'Un titre sur une seule ligne, plus large que l’écran, qui le traverse de droite à gauche pendant qu’on scrolle. Chaque lettre monte à sa place au moment où elle entre dans le champ.',
    tags: ['Défilement', 'Texte', 'Sticky'],
    origin: { label: 'premotio.com, « Take the shortcut »', url: 'https://premotio.com/' },
    values: [
      'Trajet de +(écran + titre)/2 à −(écran + titre)/2 sur la hauteur de la section.',
      'Fenêtre de chaque lettre calée sur son centre, longue de 0,55 écran.',
      'Lettres de 50 % plus bas et 1,4 fois plus hautes vers leur place, courbe ressort (amortissement 0,5).',
      'Position lissée par un ressort critique de raideur 7.',
    ],
  },
  {
    name: 'scroll-letters',
    scrollDemo: true,
    title: 'Lettres au défilement',
    description:
      'Un titre révélé lettre par lettre et accroché au défilement. En montée, chaque lettre sort de plus bas en s’écrasant puis rebondit à sa place. Dans le désordre, elles grandissent dans un ordre tiré au hasard.',
    tags: ['Texte', 'Défilement', 'Apparition'],
    origin: { label: 'premotio.com, titres', url: 'https://premotio.com/' },
    values: [
      'Montée, 1,4 s par lettre, 25 ms entre deux lettres, de translateY 50 % et scaleY 1,4 vers leur place.',
      'Courbe ressort amorti à 0,5, posé à 85 % de la durée. Fondu en smoothstep entre 3 % et 30 %.',
      'Désordre, lettres de 75 % à 100 % de taille, départs répartis sur 0,5 s, fondu en 0,5 s.',
      'En mode scroll, retard par un ressort critique de raideur 3. Mode view pour jouer à l’arrivée.',
    ],
  },
  {
    name: 'reveal-lines',
    title: 'Lignes qui montent',
    description:
      'Un paragraphe qui sort de sous chacune de ses lignes, l’une juste après l’autre. Les lignes suivent la mise en page réelle et se recalculent si la largeur change.',
    tags: ['Texte', 'Apparition'],
    origin: { label: 'premotio.com, paragraphes', url: 'https://premotio.com/' },
    values: [
      'Chaque ligne monte de 120 % en 800 ms, courbe power3.out.',
      '40 ms entre deux lignes, masque élargi de 0,15 em sur les côtés.',
      'Déclenché quand 30 % du texte est visible.',
    ],
  },
  {
    name: 'roll-link',
    title: 'Lien à rouleau',
    description:
      'Au survol, les lettres du lien partent vers le haut en s’étirant pendant qu’une copie monte de dessous avec un léger rebond. À la sortie, le mouvement se rejoue dans l’autre sens.',
    tags: ['Survol', 'Lien', 'Texte'],
    origin: { label: 'premotio.com, menu et pied de page', url: 'https://premotio.com/' },
    values: [
      'Départ vers −135 % avec scaleY 1,3, 450 ms, power3.out.',
      'Arrivée depuis +135 %, 700 ms, back.out(1.7).',
      '25 ms entre deux lettres. Reprise fluide si le pointeur ressort en cours de route.',
    ],
  },
  {
    name: 'arrow-button',
    title: 'Bouton à flèche élastique',
    description:
      'Au survol, la flèche tire la pilule du bouton qui s’étire de son côté, puis la flèche s’envole et la pilule revient en ressort. Une nouvelle flèche entre de l’autre côté du texte.',
    tags: ['Survol', 'Bouton', 'Ressort'],
    origin: { label: 'premotio.com, boutons', url: 'https://premotio.com/' },
    values: [
      'Tirée de 10 px en 180 ms, power2.in, la pilule s’aplatit de 0,3 % par pixel.',
      'Retour en elastic.out(1, 0.32) sur 750 ms.',
      'Envol de la flèche en 140 ms, glissement du texte et de la nouvelle flèche en 320 ms, power3.out.',
    ],
  },
  {
    name: 'pill-switch',
    title: 'Sélecteur à pastille',
    description:
      'Un sélecteur dont la pastille sombre glisse sous l’option choisie en s’étirant. Le texte passe en blanc pile sous la pastille, grâce à une copie claire découpée à sa forme.',
    tags: ['Sélecteur', 'Clic', 'Clavier'],
    origin: { label: 'premotio.com, Off Flare Prism Bend', url: 'https://premotio.com/' },
    values: [
      'Les deux bords de la pastille bougent séparément, celui qui mène part le premier.',
      '420 ms par bord, power3.out, 90 ms de retard pour le bord qui suit (choix Nemo, le site le pilote au défilement).',
      'Navigation aux flèches du clavier, rôle radiogroup.',
    ],
  },
  {
    name: 'scroll-ruler',
    scrollDemo: true,
    title: 'Règle de défilement',
    description:
      'Une règle graduée collée au bord droit qui sert de barre de défilement. Quand on scrolle, les traits sous la position courante s’allongent et foncent, puis tout se range une seconde après. On peut la saisir.',
    tags: ['Défilement', 'Canvas', 'Navigation'],
    origin: { label: 'premotio.com, bord droit', url: 'https://premotio.com/' },
    values: [
      'Un trait tous les 11 px, 10 unités au repos et 20 sous le repère.',
      'Repère long d’au moins 88 px, retombée en cosinus sur 55 px.',
      'Apparition en 300 ms power3.out, rangement après 1 s en power3.in.',
    ],
  },
  {
    name: 'category-picker',
    title: 'Liste à flèche',
    description:
      'Une liste de grands mots. Une flèche glisse jusqu’à celui qu’on choisit, ses lettres s’écartent en vague pour lui faire de la place, et les autres s’effacent selon leur distance.',
    tags: ['Liste', 'Clic', 'Ressort'],
    origin: { label: 'premotio.com, catégories', url: 'https://premotio.com/' },
    values: [
      'Opacité 1 − 0,4 × distance jusqu’à 1, puis 0,7 − 0,1 × distance, jamais sous 0,1.',
      'Décalage des lettres en smoothstep, vague de 0,2 de la dernière vers la première.',
      'Position suivie par un ressort critique de raideur 9.',
    ],
  },
  {
    name: 'step-scroller',
    title: 'Étapes qui défilent',
    description:
      'Des étapes numérotées dans une fenêtre étroite qui garde l’étape choisie au centre. Les autres pâlissent et une règle graduée à gauche suit la position.',
    tags: ['Liste', 'Étapes', 'Ressort'],
    origin: { label: 'premotio.com, « Swap the media »', url: 'https://premotio.com/' },
    values: [
      'Position suivie par un ressort critique de raideur 9.',
      'Opacité selon la distance, jamais sous 0,15.',
      'Règle à un trait tous les 11 px. Mise en page approchée, le site la pilote au défilement.',
    ],
  },
  {
    name: 'bobbing-pills',
    title: 'Pastilles flottantes',
    description:
      'Des pastilles posées de travers qui flottent doucement, chacune à son rythme, et apparaissent en grandissant l’une après l’autre.',
    tags: ['Boucle', 'Décor', 'Apparition'],
    origin: { label: 'premotio.com, section MCP', url: 'https://premotio.com/' },
    values: [
      'Flottement de ±5 px, ease-in-out, aller-retour en 2,8 s, 3,3 s et 3 s.',
      'Décalages de 0, −1,2 s et −2,1 s, inclinaisons de −5°, 3° et −2°.',
      'Apparition de 60 % à 100 % de taille, 120 ms entre deux pastilles.',
    ],
  },
  {
    name: 'chat-playback',
    title: 'Conversation jouée',
    description:
      'Une conversation avec un agent qui se joue toute seule. Le message se tape avec un curseur qui clignote, part dans la conversation, l’outil appelé s’affiche puis la réponse. Les anciens échanges pâlissent.',
    tags: ['Démo', 'Boucle', 'IA'],
    origin: { label: 'premotio.com, démo MCP', url: 'https://premotio.com/' },
    values: [
      'Curseur qui clignote en 1,06 s, step-end.',
      'Frappe à 38 ms par lettre, outil 500 ms après l’envoi, réponse 900 ms plus tard (choix Nemo, le site la pilote au défilement).',
      'Anciens échanges à 45 % d’opacité, boucle à l’écran.',
    ],
  },
  {
    name: 'format-frame',
    title: 'Cadre de format',
    description:
      'Un cadre central qui change de proportions en douceur, entouré de repères en pointillés, un carré et un paysage, découpés autour de lui.',
    tags: ['Média', 'Format', 'Transition'],
    origin: { label: 'premotio.com, export', url: 'https://premotio.com/' },
    values: [
      'Cadre de 535 sur 544. Le vertical prend toute la hauteur, le carré se cale sur le repère carré (80,84 %), le paysage sur le repère paysage (55,36 %).',
      'Repères en pointillés à 35 % d’opacité, découpés exactement au bord de l’écran, rayon de 20 px.',
      'Au clic, changement en 600 ms, power3.inOut. Sur le site, le changement se fait au défilement, voir Formats au défilement.',
    ],
  },
  {
    name: 'loader-counter',
    title: 'Chargement à rouleaux',
    description:
      'Un écran de chargement dont le pourcentage rattrape le vrai chargement en douceur. Chaque chiffre qui change roule vers le haut en s’étirant, puis l’écran s’efface à 100.',
    tags: ['Chargement', 'Chiffres'],
    origin: { label: 'premotio.com, chargement', url: 'https://premotio.com/' },
    values: [
      'Vitesse entre la moitié de la course par seconde et la course entière en 1,2 s, selon le retard.',
      'Chiffres de −135 % et scaleY 1,3, 450 ms, power3.out, 25 ms entre deux chiffres.',
      'Pause de 200 ms à 100, puis fondu de 300 ms.',
    ],
  },
  {
    name: 'handoff-zoom',
    scrollDemo: true,
    title: 'Fin de page qui s’ouvre',
    description:
      'Un aperçu attend en fin de page aux deux tiers de sa taille. Si on continue à scroller, une capsule se remplit et l’aperçu grossit, puis il s’agrandit jusqu’à remplir l’écran et ouvre la suite.',
    tags: ['Défilement', 'Fin de page', 'Ressort'],
    origin: { label: 'premotio.com, ouverture de l’app', url: 'https://premotio.com/' },
    values: [
      'Aperçu à 66 %, rayon 20 px qui s’efface en racine carrée.',
      '700 px de molette pour remplir, vidange en 0,9 s après 90 ms sans molette.',
      'Barre suivie par un ressort (pulsation 9, amortissement 0,8), aperçu grossi de 30 % au plus avant l’ouverture.',
    ],
  },
  {
    name: 'poster-morph',
    title: 'Affiches qui changent de forme',
    description:
      'Une scène WebGL d’affiches qui passent d’une disposition à l’autre : carrousel, anneau, grille, mur penché, tambour ou champ en profondeur. Chaque affiche part un peu après la précédente et l’ensemble suit le pointeur.',
    tags: ['WebGL', 'three.js', 'Transition'],
    origin: { label: 'premotio.com, catégories et mur d’affiches', url: 'https://premotio.com/' },
    values: [
      'Passage d’une disposition à l’autre en 1,1 s, courbe power3.inOut, 22 ms entre deux affiches.',
      'Carrousel en cylindre qui tourne à 0,18 rad/s, anneau à plat à 0,12 rad/s, tambour autour de l’axe horizontal.',
      'Mur penché de −0,75 rad et 0,55 rad, inclinaison de 0,12 rad selon le pointeur.',
      'Recréation Nemo, le site utilise son propre moteur de rendu.',
    ],
  },
  {
    name: 'poster-vortex',
    title: 'Tourbillon d’affiches',
    description:
      'Des affiches qui arrivent du fond en tourbillonnant autour de l’axe de la caméra puis la dépassent. Plus une affiche va vite à l’écran, plus elle laisse une traîne qui sépare le rouge, le vert et le bleu.',
    tags: ['WebGL', 'three.js', 'Boucle'],
    origin: { label: 'premotio.com, accueil', url: 'https://premotio.com/' },
    values: [
      'Trajet de −28 à +6 unités en 9 s, 0,6 tour autour de l’axe.',
      'Fondu sur les 18 premiers et les 10 derniers pour cent du trajet.',
      'Traîne de 8 lectures proportionnelle à la vitesse à l’écran, couleurs décalées de 35 %.',
      'Recréation Nemo, mesurée à l’œil sur la page.',
    ],
  },
  {
    name: 'distort-image',
    title: 'Image déformée',
    description:
      'Une image passée dans un shader. Éclat l’étire en rayons depuis un point, Prisme sépare ses couleurs, Courbe la gonfle comme une loupe. Le point suit le pointeur et le changement d’effet se fait en fondu.',
    tags: ['WebGL', 'Shader', 'Image'],
    origin: { label: 'premotio.com, « Distort anything »', url: 'https://premotio.com/' },
    values: [
      'Intensité de 0 à 300 %, comme sur le site.',
      'Éclat en 24 lectures le long du rayon, Prisme décalé de 4,5 % par 100 %, Courbe jusqu’à 35 % de grossissement.',
      'Shaders écrits par Nemo, ceux du site ne sont pas repris.',
    ],
  },
  {
    name: 'scroll-story',
    scrollDemo: true,
    title: 'Fil continu au défilement',
    description:
      'Toute une page tenue par un seul fil. La scène reste collée à l’écran et les mêmes affiches passent d’une forme à la suivante pendant qu’on scrolle, du carrousel au mur, au ruban, à l’anneau puis à la pile, chacune un peu après sa voisine. Le texte de chaque scène entre et sort au même rythme.',
    tags: ['Défilement', 'WebGL', 'three.js', 'Transition'],
    origin: { label: 'premotio.com, la page d’accueil entière', url: 'https://premotio.com/' },
    values: [
      'Une seule scène collée sur toute la page, rien n’est minuté, tout est piloté par le défilement.',
      'Changement de forme sur 82 % de chaque scène, les départs des affiches étalés sur 40 % de la scène. Pause courte entre deux formes, comme sur le site.',
      'Léger balancement calé sur toute l’histoire, pour que rien ne se fige pendant les pauses.',
      'Texte qui entre sur les 18 premiers pour cent de la scène et sort sur les 18 derniers, 60 px de course.',
      'Défilement adouci par un ressort de raideur 4,5, proche du lissage de la molette du site.',
    ],
  },
  {
    name: 'format-scroll',
    scrollDemo: true,
    title: 'Formats au défilement',
    description:
      'Une section collée à l’écran. Le titre monte lettre par lettre, les réglages arrivent rangée par rangée, puis l’écran passe du vertical au carré puis au paysage au rythme du défilement, avec la pastille du sélecteur qui glisse en même temps. À la fin, tout repart dans l’autre sens.',
    tags: ['Défilement', 'Format', 'Sélecteur'],
    origin: { label: 'premotio.com, « Make it once »', url: 'https://premotio.com/' },
    values: [
      'Mesuré pour un écran de 900 px. Entrée sur 0,55 écran, pause de 0,2 écran sur le premier format.',
      'Chaque changement de format dure 0,55 écran, suivi d’une pause de 0,45 écran, et 0,9 écran sur le dernier.',
      'Largeur et hauteur mélangées au même rythme, la pastille suit la même progression, entre ses deux options.',
      'Lettres du titre de 50 % et scaleY 1,4 vers leur place avec un dépassement de 7,6 %. Rangées de 60 % vers 0, la seconde 0,2 plus tard.',
      'Sortie sur 0,55 écran, écran et repères réduits à 80 % en s’effaçant, rangées qui repartent de 40 % vers le haut.',
      'Seul le défilement pilote l’effet. Sur le site, ni le clic ni le survol ne changent le format.',
    ],
  },
  {
    name: 'mac-dock',
    title: 'Dock façon macOS',
    description:
      'Un dock flottant en verre dépoli qui monte en fondu à l’arrivée. Au survol, l’icône grossit et monte sur un ressort qui rebondit, et son nom apparaît au-dessus. Au clic, elle se tasse. Séparateurs entre les groupes, version claire et sombre.',
    tags: ['Navigation', 'Survol', 'Ressort'],
    origin: { label: '21st.dev, « Mac OS Dock »', url: 'https://21st.dev/' },
    values: [
      'Arrivée de 50 px vers le haut en fondu, 500 ms.',
      'Survol à 120 % et 8 px plus haut, ressort de raideur 400 et d’amortissement 17. Clic à 90 %.',
      'Nom au-dessus, de 10 px plus bas vers sa place, ressort 500 et 25, fondu en 300 ms. Il s’affiche aussi au clavier.',
      'Ressorts écrits en courbes CSS linear(), sans librairie d’animation.',
    ],
  },
  {
    name: 'circular-dock-menu',
    title: 'Menu dock en arc',
    description:
      'Un gros bouton rond dont le plus se change en croix. À l’ouverture, les options jaillissent du bouton et se rangent en arc vers le haut à gauche, du flou au net, la plus proche d’abord. Un choix, un clic dehors ou Échap referment le menu.',
    tags: ['Navigation', 'Menu', 'Ressort'],
    origin: { label: '21st.dev, « Circular Dock Menu » de Sona UI', url: 'https://21st.dev/' },
    values: [
      'Arc de 500 px à −140° pour la première option jusqu’à 230 px à −104° pour la dernière, inclinaison de −12° à −3°.',
      'Ouverture sur un ressort de raideur 420, amortissement 32, masse 0,8, depuis 56 % de taille, 8° et un flou de 10 px. 45 ms entre deux options, la dernière d’abord.',
      'Fermeture en 200 ms ease-in-out vers 48 % et 10°, 25 ms entre deux options, la première d’abord.',
      'Bouton de 96 px, survol à 104 %, clic à 94 %. Options survolées à 105 %, cliquées à 96 %.',
    ],
  },
  {
    name: 'busy-label',
    title: 'Bouton en cours',
    description:
      'Le libellé d’un bouton pendant une action, une suppression par exemple. Trois petits points tombent l’un après l’autre, se posent, s’effacent et recommencent. Le bouton garde sa largeur entre les deux libellés.',
    tags: ['Bouton', 'Chargement'],
    values: [
      'Chaque point tombe de 8 px en apparaissant, cycle de 1,4 s, courbe cubic-bezier(0.23, 1, 0.32, 1).',
      'Posé de 24 % à 72 % du cycle, effacé à 88 %.',
      '140 ms entre deux points. Points de 3 px, 2 px d’écart, couleur du texte.',
      'Si l’appareil réduit les animations, les points clignotent sur place en 1,2 s, 200 ms d’écart.',
    ],
  },
]
