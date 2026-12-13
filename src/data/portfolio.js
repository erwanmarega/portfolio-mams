import heroDoudounes from '../assets/photos/hero-groupe-doudounes.jpg'
import heroArbresRoses from '../assets/photos/hero-portrait-arbres-roses.jpg'
import heroSabre from '../assets/photos/hero-portrait-sabre.jpg'
import heroMotos from '../assets/photos/hero-groupe-motos.jpg'
import portraitStudioNoir from '../assets/photos/portrait-studio-noir.jpg'
import portraitSouriant from '../assets/photos/portrait-souriant.jpg'
import portraitLumiereRouge from '../assets/photos/portrait-lumiere-rouge.jpg'
import portraitMaquillageSang from '../assets/photos/portrait-maquillage-sang.jpg'
import nuitCouloirVert from '../assets/photos/nuit-couloir-vert.jpg'
import nuitVoitureFumee from '../assets/photos/nuit-voiture-fumee.jpg'
import nuitGroupe from '../assets/photos/nuit-groupe.jpg'
import podcastEcoAnxiete from '../assets/photos/podcast-eco-anxiete.jpg'
import podcastPremiersSecours from '../assets/photos/podcast-premiers-secours.jpg'
import labelLogo from '../assets/photos/label-logo.jpg'
import labelStudio from '../assets/photos/label-studio.jpg'
import labelChaineYoutube from '../assets/photos/label-chaine-youtube.jpg'
import portraitStudioBonnet from '../assets/photos/portrait-studio-bonnet.jpg'
import portraitStudioSourire from '../assets/photos/portrait-studio-sourire.jpg'
import studioVioletVesteCuir from '../assets/photos/studio-violet-veste-cuir.jpg'
import studioVioletPlanLarge from '../assets/photos/studio-violet-plan-large.jpg'
import studioBillardCasquette from '../assets/photos/studio-billard-casquette.jpg'
import studioBillardGrosPlan from '../assets/photos/studio-billard-gros-plan.jpg'
import tournageCameraGroupe from '../assets/photos/tournage-camera-groupe.jpg'
import tournageFumee from '../assets/photos/tournage-fumee.jpg'
import tournageMonument from '../assets/photos/tournage-monument.jpg'
import merFalaisePortrait from '../assets/photos/mer-falaise-portrait.jpg'
import merSilhouette from '../assets/photos/mer-silhouette.jpg'
import merRambardeVille from '../assets/photos/mer-rambarde-ville.jpg'
import merVagues from '../assets/photos/mer-vagues.jpg'
import objetFigurineCloche from '../assets/photos/objet-figurine-cloche.jpg'
import objetFigurineVerte from '../assets/photos/objet-figurine-verte.jpg'
import objetFigurineOrange from '../assets/photos/objet-figurine-orange.jpg'
import aboutPortrait from '../assets/photos/about-portrait.jpg'

const image = (src, width, height, alt) => ({ src, width, height, alt })
const video = (name) => ({
  src: `${import.meta.env.BASE_URL}videos/${name}.mp4`,
  poster: `${import.meta.env.BASE_URL}videos/${name}-poster.jpg`,
  width: 720,
  height: 1280,
})

export const profile = {
  name: 'Mahmoud El Hariri',
  subtitle: 'Photographe, 18 ans. Cofondateur du label 3.8 Record.',
  email: 'mahmoudelhariri07@gmail.com',
  phone: { label: '06 40 42 16 83', href: 'tel:+33640421683' },
}

export const navLinks = [
  { label: 'Photo', hash: '#photo' },
  { label: 'Vidéo', hash: '#video' },
  { label: 'Podcast', hash: '#podcast' },
  { label: '3.8 Record', hash: '#label' },
  { label: 'À propos', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
]

export const marqueeItems = ['Photo', 'Vidéo', 'Podcast', '3.8 Record']

export const heroImages = {
  main: image(heroDoudounes, 1600, 899, 'Groupe en doudounes noires brillantes, de nuit'),
  roses: image(heroArbresRoses, 899, 1600, 'Portrait de nuit sous des arbres éclairés en rose'),
  sabre: image(
    heroSabre,
    899,
    1600,
    'Portrait avec un sabre, maquillage de blessures et lumière rose',
  ),
  motos: image(
    heroMotos,
    1600,
    899,
    'Groupe cagoulé devant des motos cross dans un parking souterrain',
  ),
}

export const photoSeries = {
  portraits: {
    title: 'Portraits',
    images: [
      image(portraitStudioNoir, 1600, 899, 'Portrait en studio sur fond noir'),
      image(portraitSouriant, 1600, 900, 'Portrait souriant sur fond sombre'),
      image(portraitLumiereRouge, 899, 1600, 'Portrait en lumière rouge, bonnet et doudoune'),
      image(
        portraitMaquillageSang,
        899,
        1600,
        'Portrait en lumière sombre avec maquillage de sang',
      ),
      image(
        portraitStudioBonnet,
        899,
        1600,
        'Portrait en studio sur fond clair, bonnet bleu et sweat gris, regard baissé',
      ),
      image(
        portraitStudioSourire,
        899,
        1600,
        'Portrait en studio, bras croisés et grand sourire, bonnet bleu',
      ),
    ],
  },
  studio: {
    title: 'Studio',
    images: [
      image(
        studioVioletVesteCuir,
        899,
        1600,
        'Portrait en studio sous lumière violette, veste en cuir et dreadlocks',
      ),
      image(
        studioVioletPlanLarge,
        1600,
        899,
        'Plan large en studio violet, le modèle ajuste sa veste en cuir',
      ),
      image(
        studioBillardCasquette,
        1600,
        899,
        'Portrait près d’un billard en lumière violette, casquette et foulard, queue de billard à la main',
      ),
      image(
        studioBillardGrosPlan,
        899,
        1600,
        'Gros plan en lumière violette, casquette et foulard, visage dans l’ombre',
      ),
    ],
  },
  tournages: {
    title: 'Tournages',
    intro: 'Photos prises sur les tournages de clips.',
    images: [
      image(
        tournageCameraGroupe,
        1600,
        899,
        'Tournage de clip de nuit : un vidéaste filme un groupe, au centre un homme cagoulé avec des lunettes noires',
      ),
      image(
        tournageFumee,
        1600,
        899,
        'Tournage de clip de nuit, un groupe face aux caméras dans la fumée',
      ),
      image(tournageMonument, 899, 1600, 'Portrait de nuit, appuyé contre un monument en pierre'),
    ],
  },
  nuit: {
    title: 'Nuit',
    images: [
      image(
        nuitCouloirVert,
        915,
        1600,
        'Portrait dans un couloir à lumière verte, lunettes de soleil',
      ),
      image(nuitVoitureFumee, 900, 1600, 'Homme assis dans une voiture, nuage de fumée'),
      image(nuitGroupe, 1600, 899, 'Photo de groupe de nuit'),
    ],
  },
  mer: {
    title: 'Bord de mer',
    images: [
      image(
        merFalaisePortrait,
        1600,
        899,
        'Portrait en haut d’une falaise, doudoune noire et lunettes, la mer en arrière-plan',
      ),
      image(merSilhouette, 1600, 899, 'Silhouette face à la mer depuis une falaise, ciel gris'),
      image(
        merRambardeVille,
        899,
        1600,
        'Homme de dos accoudé à une rambarde, la ville et la mer en contrebas',
      ),
      image(merVagues, 1600, 899, 'Vagues turquoise au pied d’une falaise'),
    ],
  },
  objets: {
    title: 'Objets',
    images: [
      image(
        objetFigurineCloche,
        900,
        1600,
        'Figurine en pâte à modeler sous une cloche en verre, fleurs séchées jaunes',
      ),
      image(
        objetFigurineVerte,
        899,
        1600,
        'Petite figurine verte sous une cloche en verre, plume blanche',
      ),
      image(objetFigurineOrange, 899, 1600, 'Figurine orange sous une cloche en verre, épi séché'),
    ],
  },
}

const videoAsset = (file) => `${import.meta.env.BASE_URL}videos/${file}`

export const featuredClip = {
  eyebrow: 'Nouveau',
  title: 'Dernier tournage',
  description: 'Un clip tourné dans une salle de billard, sous lumière bleue.',
  duration: '1:31',
  src: videoAsset('clip-billard.mp4'),
  teaser: videoAsset('clip-billard-teaser.mp4'),
  ambient: videoAsset('clip-billard-ambient.mp4'),
  poster: videoAsset('clip-billard-poster.jpg'),
  width: 1080,
  height: 1920,
  label: 'Clip tourné dans une salle de billard, sous lumière bleue',
}

export const videos = [
  { title: 'Vidéo 1', ...video('v1') },
  { title: 'Vidéo 2', ...video('v2') },
]

export const podcasts = [
  {
    title: 'Éco-anxiété',
    description:
      'Émission-débat sur la santé mentale et l’environnement. J’y suis intervenu en tant qu’invité.',
    image: image(
      podcastEcoAnxiete,
      835,
      565,
      'Équipe du podcast sur l’éco-anxiété, debout dans une salle',
    ),
    link: {
      label: 'Voir l’émission sur YouTube',
      url: 'https://www.youtube.com/watch?v=Wt-qi7iE6mI',
    },
  },
  {
    title: 'Premiers secours en santé mentale',
    description:
      'Émission-débat sur la santé mentale des jeunes, que nous avons écrite nous-mêmes.',
    image: image(
      podcastPremiersSecours,
      1009,
      908,
      'Plateau du podcast sur les premiers secours en santé mentale, avec les caméras',
    ),
    link: {
      label: 'Voir l’émission sur YouTube',
      url: 'https://www.youtube.com/watch?v=yF4qVSRp_ME',
    },
  },
]

export const label = {
  paragraphs: [
    '3.8 Record est un label que j’ai ouvert avec un ami pour produire et manager un artiste\u00a0: le rappeur EL D.',
    'De mon côté, je donne des idées artistiques, par exemple pour les clips et les toplines.',
    'Avec le label, nous avions un home studio. Le voici.',
  ],
  logo: image(
    labelLogo,
    1000,
    1000,
    'Logo de 3.8 Record, des dents en diamants autour du nom du label',
  ),
  studio: image(
    labelStudio,
    1050,
    1400,
    'Le home studio de 3.8 Record, éclairé en violet, avec écrans, micro et plafond miroir',
  ),
  channel: {
    image: image(
      labelChaineYoutube,
      1600,
      970,
      'Chaîne YouTube de EL D, avec ses quatre clips officiels',
    ),
    url: 'https://www.youtube.com/@DonvitoST',
    linkLabel: 'Voir la chaîne YouTube de EL D',
  },
}

export const about = {
  image: image(
    aboutPortrait,
    984,
    1230,
    'Portrait de Mahmoud El Hariri en selfie dans un miroir, lunettes transparentes, décor rouge',
  ),
  paragraphs: [
    'Je suis photographe et je m’intéresse aussi à la vidéo et au podcast. Avec 3.8 Record, je donne aussi des idées artistiques pour les clips et les toplines de notre artiste.',
    'Disponible pour des prestations\u00a0: photos sur les tournages de clips, sessions studio et shootings en studio photo.',
  ],
}

export const socials = [
  { label: 'Instagram', handle: '@mam_s.91', url: 'https://www.instagram.com/mam_s.91' },
  { label: 'TikTok', handle: '@mam_s.91', url: 'https://www.tiktok.com/@mam_s.91' },
]
