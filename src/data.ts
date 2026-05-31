/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, CafeEvent, Review } from './types';

export const MENU_CATEGORIES = [
  { id: 'coffee', label: 'Kaffee ☕' },
  { id: 'hot-drinks', label: 'Warme Getränke 🍵' },
  { id: 'cold-drinks', label: 'Kalte Getränke 🍹' },
  { id: 'food-cake', label: 'Essen & Kuchen 🍰' },
  { id: 'beans-to-buy', label: 'Bohnen kaufen 🎒' }
];

export const MENU_ITEMS: Record<string, MenuItem[]> = {
  coffee: [
    {
      id: 'c1',
      name: 'Doppelter Espresso',
      description: 'Unser saisonaler Single-Origin-Espresso aus Sidamo, Äthiopien. Geschmacksnoten von Lavendel, Pfirsich und Bergamotte.',
      price: 3.20,
      tags: ['Single Origin', 'Bio', 'Helle bis mittlere Röstung']
    },
    {
      id: 'c2',
      name: 'Flat White',
      description: 'Zwei Espresso-Shots aus unserer Hausmischung, verfeinert mit cremigem, mikrostrukturiertem Vollmilchschaum aus der Region.',
      price: 4.20,
      tags: ['Regionale Milch verfügbar', 'Beliebt']
    },
    {
      id: 'c3',
      name: 'Klassischer Cappuccino',
      description: 'Kräftiger, ausgewogener Espresso mit gleichen Teilen gedämpfter Milch und seidigem Milchschaum, leicht bestreut mit 100% Rohkakao.',
      price: 3.90,
      tags: ['Barista Gießkunst']
    },
    {
      id: 'c4',
      name: 'Handfilter (V60)',
      description: 'Langsames, präzises Aufbrühen von Hand mit unseren frisch gerösteten Single-Origin-Bohnen. Rein und aromatisch mit floralen Noten.',
      price: 4.80,
      tags: ['Besondere Ernte', 'Nur als Filter']
    },
    {
      id: 'c5',
      name: 'AeroPress',
      description: 'Vollmundiger, intensiver Brühstil mit hoher Ölerhaltung. Kräftiges Geschmacksprofil auf Wunsch kuratiert.',
      price: 4.50,
      tags: ['Kräftiger Körper']
    },
    {
      id: 'c6',
      name: 'Cold Brew',
      description: '18 Stunden lang in kaltem Thüringer Quellwasser extrahiert. Unglaublich mild, mit Schokoladenuntertönen und auf Eis serviert.',
      price: 4.50,
      tags: ['Säurearm', 'Saisonal']
    },
    {
      id: 'c7',
      name: 'Latte Macchiato',
      description: 'Formvollendeter, dreischichtiger Klassiker. Cremig aufgeschäumte Milch gezeichnet mit einem erstklassigen Espresso-Shot.',
      price: 4.30,
      tags: ['Dreischichtig']
    },
    {
      id: 'c8',
      name: 'Americano',
      description: 'Zwei Espresso-Shots mit heißem Wasser verlängert, wobei die dichte Espresso-Crema erhalten bleibt.',
      price: 3.50
    }
  ],
  'hot-drinks': [
    {
      id: 'h1',
      name: 'Zeremonieller Matcha Latte',
      description: 'Traditionell zubereiteter japanischer Uji-Matcha, serviert mit warmer Hafermilch und einem Hauch von Bio-Agavendicksaft.',
      price: 4.90,
      tags: ['Antioxidantien-reich', 'Vegan-freundlich']
    },
    {
      id: 'h2',
      name: 'Ayurvedische Goldene Milch',
      description: 'Warme Milch mit frisch geriebener Kurkumawurzel, Kardamom, Ingwer, schwarzem Pfeffer und Bio-Kokosblütennektar.',
      price: 4.60,
      tags: ['Wellness-Boost']
    },
    {
      id: 'h3',
      name: 'Chai Latte',
      description: 'Gewürztee-Mischung nach traditionellem Hausrezept schonend aufgekocht, serviert mit luftigem Milchschaum.',
      price: 4.50,
      tags: ['Süß & Würzig']
    },
    {
      id: 'h4',
      name: 'Dunkle Heiße Schokolade',
      description: 'Feinste 70%ige ecuadorianische Kakaomasse schmilzt in reichhaltiger, gedämpfter Alpenmilch mit echten Vanille-Auszügen.',
      price: 4.20,
      tags: ['Klassischer Genuss']
    },
    {
      id: 'h5',
      name: 'Thüringer Kräutertee',
      description: 'Auswahl an lokalen Bio-Kräutern von regionalen Thüringer Wiesen: Kamille, Minze und Salbei.',
      price: 3.80,
      tags: ['Koffeinfrei', 'Aus Bio-Anbau']
    }
  ],
  'cold-drinks': [
    {
      id: 'cd1',
      name: 'Espresso Tonic',
      description: 'Ein doppelter Espresso-Shot über eisgekühltem Premium-Tonic-Water und einer frischen Rosmarinnadel.',
      price: 5.40,
      tags: ['Sommerhit', 'Spritzig']
    },
    {
      id: 'cd2',
      name: 'Iced Latte Macchiato',
      description: 'Gekühlte Alpenmilch über Eiswürfeln, Espresso-Shot und hausgemachte Vanillesüße, eisig geschüttelt.',
      price: 4.60
    },
    {
      id: 'cd3',
      name: 'Fritz-Kola & Limonaden',
      description: 'Original Fritz-Kola aus Hamburg in verschiedenen Sorten. Erstklassige Zutaten mit ordentlich Koffeinkick.',
      price: 3.50,
      tags: ['Gekühlte Glasflasche']
    },
    {
      id: 'cd4',
      name: 'Thüringer Apfelschorle',
      description: 'Naturtrüber Bio-Apfelsaft direkt von Thüringer Streuobstwiesen, aufgefüllt mit sprudelndem Mineralwasser.',
      price: 3.90,
      tags: ['100% Regionales Obst']
    }
  ],
  'food-cake': [
    {
      id: 'f1',
      name: 'Warmes Sauerteig-Croissant',
      description: 'Frisch am Morgen vom Bäcker nebenan gebacken, serviert mit Bio-Sauerrahmbutter und hausgemachter Waldbeer-Marmelade.',
      price: 3.40,
      tags: ['Bäckerhandwerk', 'Täglich frisch']
    },
    {
      id: 'f2',
      name: 'Rosmarin-Sauerteigbrot',
      description: 'Belegt mit reifen Avocadoscheiben, frischer Gartenkresse, Bio-Olivenöl und Thüringer Meersalz-Kristallen.',
      price: 7.90,
      tags: ['Herzhaft', 'Vegane Option']
    },
    {
      id: 'f3',
      name: 'Veganer Pecannuss-Brownie',
      description: 'Köstlich saftiger Schokoladen-Fudge-Brownie mit ganzen gerösteten Pecannüssen und einer Prise grobem Maldon-Meersalz.',
      price: 3.90,
      tags: ['Vegan', 'Glutenfreie Option']
    },
    {
      id: 'f4',
      name: 'Thüringer Streuselkuchen',
      description: 'Unser traditioneller Hefekuchen mit saisonalen Sauerkirschen und butterweichen Riesenstreuseln. Nach geheimem Familienrezept.',
      price: 4.10,
      tags: ['Lokale Tradition', 'Spezialität des Hauses']
    },
    {
      id: 'f5',
      name: 'Milchschaum-Traum (Junior)',
      description: 'Ein warmer Babyccino mit süßer Zimtverzierung, serviert mit einem leckeren Bio-Keks für unsere jüngsten Gäste.',
      price: 2.20,
      tags: ['Kinderkarte', 'Schokostaub']
    }
  ],
  'beans-to-buy': [
    {
      id: 'b1',
      name: 'Bohnea Hausmischung (250g)',
      description: '50% Brasilien Santos & 50% Peru Chanchamayo. Direkter Handel. Mitteldunkle Röstung mit feinen Noten von Schokolade, braunem Zucker und Haselnuss.',
      price: 9.80,
      tags: ['Ganze Bohnen', 'Espresso-Spezialist']
    },
    {
      id: 'b2',
      name: 'Äthiopien Sidamo Single Origin (250g)',
      description: '100% Heirloom Arabica. Natürlich sonnengetrocknet. Helle Röstung, hervorragend geeignet für Filter, V60 und Cold Brew. Beerig und fruchtig.',
      price: 11.50,
      tags: ['Ganze Bohnen', 'In Erfurt geröstet']
    },
    {
      id: 'b3',
      name: 'Bohnea "Fischmarkt Gold" (250g)',
      description: 'Unsere Signatur-Espresso-Kreation: 70% gewaschene Arabica-Bohnen und 30% feinster Robusta für eine dicke, samtige Crema. Marzipan-Aromen.',
      price: 10.50,
      tags: ['Favorit des Röstmeisters']
    },
    {
      id: 'b4',
      name: 'Gentle Decaf (Co2-Entkoffeiniert) (250g)',
      description: '100% Arabica. Schonendes CO2-Entkoffeinierungsverfahren ganz ohne Chemie. Behält ein volles Aroma von Karamell und Rosinen.',
      price: 10.20,
      tags: ['Schonend entkoffeiniert']
    }
  ]
};

export const CAFE_EVENTS: CafeEvent[] = [
  {
    id: 'e1',
    title: 'Spezialitätenkaffee & Bar',
    date: 'Hauseigene Röstungen',
    time: 'Frisch gebrüht',
    description: 'Meisterhaft zubereiteter Espresso und Filterkaffee aus unserer eigenen Rösterei. Von fein-fruchtig bis schokoladig – handwerklich perfekt zubereitet an unserer Siebträgermaschine.',
    type: 'barista',
    tag: 'Barista-Handwerk'
  },
  {
    id: 'e2',
    title: 'Konditorei & Kuchen',
    date: 'Täglich frisch gebacken',
    time: 'Hausgemachte Vielfalt',
    description: 'Eine liebevoll gefüllte Vitrine voller feiner Kuchen, cremiger Fruchttörtchen, üppiger Cheesecakes und hausgemachter Spezialitäten, die Ihren Nachmittag versüßen.',
    type: 'workshop',
    tag: 'Aus der Backstube'
  },
  {
    id: 'e3',
    title: 'Sonnenterrasse & Aperitifs',
    date: 'Erfurter Altstadtflair',
    time: 'Malerische Kulisse',
    description: 'Genießen Sie spritzige Aperitifs, erlesene Weine und feinste Kaffeespezialitäten auf unserer sonnigen Terrasse am Fischmarkt mit direktem Blick auf das Erfurter Rathaus.',
    type: 'live-music',
    tag: 'Aperitif & Wein'
  },
  {
    id: 'e4',
    title: 'Frühstück & Kaffeeklatsch',
    date: 'Auszeit vom Alltag',
    time: 'Verweilen & Genießen',
    description: 'Egal ob ausgiebiges Sonntagsfrühstück oder die kleine Pause zwischendurch: Lassen Sie sich verwöhnen mit frisch geschäumtem Cappuccino und fein gedeckten Köstlichkeiten.',
    type: 'sports',
    tag: 'Verwöhnmomente'
  }
];

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Johanna Müller',
    rating: 5,
    comment: 'Der absolut beste Flat White in ganz Erfurt! Direkt am wunderschönen Fischmarkt gelegen. Die Baristi sind extrem freundlich und erklären leidenschaftlich die Aromen des Kaffees.',
    date: 'Vor 2 Wochen'
  },
  {
    id: 'r2',
    name: 'Markus Weber',
    rating: 5,
    comment: 'Gemütlich, einladend und Kaffeequalität auf absolutem Top-Niveau. Die frisch gerösteten Bohnen für zu Hause sind der Wahnsinn. Hunde sind herzlich willkommen und die Rampe am Eingang macht es rollstuhlgerecht.',
    date: 'Vor 1 Monat'
  },
  {
    id: 'r3',
    name: 'Sarah Schmidt',
    rating: 4,
    comment: 'Wunderbarer Ort zum Verweilen bei Sonntagskaffee und Kuchen. Der Kirschstreuselkuchen ist köstlich, genau wie von Oma! Super Geduld des Teams trotz des Wochenendtrubels in der Altstadt.',
    date: 'Vor 3 Wochen'
  }
];
