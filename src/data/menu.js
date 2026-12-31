/**
 * Velvet Crumb — Editable Product Catalog & Store Details
 *
 * To add, remove, or update products, simply edit the MENU_ITEMS array below.
 * Images are statically imported so Vite bundles them with relative paths
 * (compatible with GitHub Pages subdirectory hosting).
 */

import heroPatisserieImg from '../assets/images/hero_patisserie_spread_1798706839000.jpg';
import cakeValrhonaImg from '../assets/images/cake_valrhona_noir_1798706839614.jpg';
import cakeOperaImg from '../assets/images/cake_hazelnut_opera_1798707095331.jpg';
import tartPistachioImg from '../assets/images/tart_pistachio_berry_1798706840202.jpg';
import tartLemonYuzuImg from '../assets/images/tart_lemon_yuzu_1798707093812.jpg';
import pastryCroissantImg from '../assets/images/pastry_almond_croissant_1798706840299.jpg';
import pastryMillefeuilleImg from '../assets/images/pastry_caramel_millefeuille_1798707095000.jpg';
import macaronBoxImg from '../assets/images/macaron_assorted_box_1798706839828.jpg';
import macaronEarlGreyImg from '../assets/images/macaron_earl_grey_1798707093993.jpg';
import beverageCortadoImg from '../assets/images/beverage_espresso_cortado_1798706840519.jpg';
import beverageMatchaImg from '../assets/images/beverage_matcha_latte_1798707096470.jpg';
import beverageHotChocImg from '../assets/images/beverage_parisian_chocolate_1798707095096.jpg';

export const HERO_IMAGE = heroPatisserieImg;

export const CATEGORIES = [
  'All',
  'Cakes',
  'Pastries',
  'Tarts',
  'Macarons',
  'Beverages',
];

export const DIETARY_FILTERS = ['All', 'Eggless', 'Gluten-Free'];

export const STORE_INFO = {
  brandName: 'Velvet Crumb',
  tagline: 'Small-batch French patisserie crafted daily with Valrhona cacao, cultured Normandy butter, and seasonal stone fruit.',
  // Update this number (country code + number, digits only) for live WhatsApp ordering
  whatsappNumber: '12125550194',
  phoneDisplay: '+1 (212) 555-0194',
  email: 'hello@velvetcrumb.com',
  addressLine1: '148 Mercer Street, Suite B',
  addressLine2: 'SoHo, New York, NY 10012',
  freeDeliveryThreshold: 75,
  deliveryFee: 8,
  hours: [
    { days: 'Tuesday – Friday', time: '8:00 AM – 7:00 PM' },
    { days: 'Saturday – Sunday', time: '9:00 AM – 6:00 PM' },
    { days: 'Monday', time: 'Closed for prep' },
  ],
  social: {
    instagram: 'https://instagram.com',
    pinterest: 'https://pinterest.com',
  },
};

export const MENU_ITEMS = [
  // ---- Signature Photographed Creations (11 Items Across Every Category) ----
  {
    id: 'valrhona-noir-entremet',
    name: 'Valrhona Noir Entremet',
    category: 'Cakes',
    description:
      '70% Guanaja dark chocolate sponge layered with silky ganache, espresso feuilletine crunch, and satin mirror glaze.',
    tastingNote: 'Deep roasted cacao · dark cherry finish',
    servings: 'Serves 8–10',
    price: 58.0,
    dietary: ['Eggless'],
    image: cakeValrhonaImg,
    featured: true,
    bestSeller: true,
  },
  {
    id: 'pistachio-raspberry-tart',
    name: 'Bronte Pistachio & Raspberry Tart',
    category: 'Tarts',
    description:
      'Crisp almond pâte sucrée filled with roasted Sicilian pistachio frangipane, vanilla mascarpone, and fresh raspberries.',
    tastingNote: 'Toasted pistachio · bright berry acidity',
    servings: 'Serves 6–8',
    price: 42.0,
    dietary: ['Contains Nuts'],
    image: tartPistachioImg,
    featured: true,
    bestSeller: true,
  },
  {
    id: 'cardamom-almond-croissant',
    name: 'Cardamom Almond Croissant',
    category: 'Pastries',
    description:
      '72-hour laminated cultured butter pastry filled with crushed green cardamom almond cream and toasted flaked almonds.',
    tastingNote: 'Brown butter · warm spiced citrus',
    servings: 'Single pastry',
    price: 6.75,
    dietary: ['Eggless'],
    image: pastryCroissantImg,
    featured: true,
    bestSeller: true,
  },
  {
    id: 'hazelnut-opera-cake',
    name: 'Piedmont Hazelnut Opéra',
    category: 'Cakes',
    description:
      'Almond jaconde sponge soaked in cold-brew syrup, alternating dark chocolate ganache and roasted hazelnut buttercream.',
    tastingNote: 'Single-origin espresso · caramelized hazelnut',
    servings: 'Serves 8–10',
    price: 54.0,
    dietary: ['Contains Nuts'],
    image: cakeOperaImg,
    featured: true,
    bestSeller: false,
  },
  {
    id: 'lemon-yuzu-meringue-tart',
    name: 'Meyer Lemon & Yuzu Tart',
    category: 'Tarts',
    description:
      'Silky citrus curd bright with Japanese yuzu juice inside a toasted sweet crust, topped with torched Swiss meringue.',
    tastingNote: 'Bright citrus · toasted meringue peaks',
    servings: 'Serves 6–8',
    price: 39.0,
    dietary: ['Vegetarian'],
    image: tartLemonYuzuImg,
    featured: true,
    bestSeller: false,
  },
  {
    id: 'salted-caramel-mille-feuille',
    name: 'Salted Caramel Mille-Feuille',
    category: 'Pastries',
    description:
      'Three crisp caramelized puff pastry wafers layered with Tahitian vanilla diplomat cream and fleur de sel amber caramel.',
    tastingNote: 'Caramelized feuilletage · salted vanilla',
    servings: 'Single pastry',
    price: 8.5,
    dietary: ['Eggless'],
    image: pastryMillefeuilleImg,
    featured: true,
    bestSeller: false,
  },
  {
    id: 'signature-macaron-coffret',
    name: 'Signature Macaron Coffret',
    category: 'Macarons',
    description:
      'Twelve hand-piped almond meringue macarons in champagne vanilla, toasted hazelnut, dark espresso, and Damascus rose.',
    tastingNote: 'Gift-wrapped ivory linen box',
    servings: '12 pieces',
    price: 38.0,
    dietary: ['Gluten-Free'],
    image: macaronBoxImg,
    featured: true,
    bestSeller: false,
  },
  {
    id: 'earl-grey-macaron-box',
    name: 'Earl Grey & Bergamot Box',
    category: 'Macarons',
    description:
      'Six delicate lavender-ivory shells flecked with whole tea leaves and filled with bergamot white chocolate ganache.',
    tastingNote: 'Floral bergamot · silky black tea',
    servings: '6 pieces',
    price: 21.0,
    dietary: ['Gluten-Free'],
    image: macaronEarlGreyImg,
    featured: true,
    bestSeller: false,
  },
  {
    id: 'vanilla-bean-cortado',
    name: 'Madagascar Vanilla Cortado',
    category: 'Beverages',
    description:
      'Double ristretto of our house single-origin roast folded into velvety steamed milk infused with whole vanilla pods.',
    tastingNote: 'Served with a butter sablé',
    servings: '6 oz fluted glass',
    price: 5.75,
    dietary: ['Eggless', 'Gluten-Free'],
    image: beverageCortadoImg,
    featured: true,
    bestSeller: false,
  },
  {
    id: 'ceremonial-matcha-oat-latte',
    name: 'Iced Uji Matcha Oat Latte',
    category: 'Beverages',
    description:
      'First-harvest ceremonial Uji green tea whisked to order and poured over chilled creamy oat milk and crystal ice.',
    tastingNote: 'Velvety umami · lightly sweetened',
    servings: '12 oz tall glass',
    price: 6.75,
    dietary: ['Eggless', 'Gluten-Free'],
    image: beverageMatchaImg,
    featured: true,
    bestSeller: false,
  },
  {
    id: 'spiced-parisian-hot-chocolate',
    name: 'Velvet Parisian Hot Chocolate',
    category: 'Beverages',
    description:
      'Thick molten 64% Valrhona dark chocolate whisked slowly with Madagascar vanilla, accompanied by whipped chantilly cream.',
    tastingNote: 'Rich cocoa · soft chantilly',
    servings: '8 oz porcelain cup',
    price: 7.5,
    dietary: ['Eggless', 'Gluten-Free'],
    image: beverageHotChocImg,
    featured: true,
    bestSeller: false,
  },

  // ---- Patisserie Counter (Additional Artisanal Selections) ----
  {
    id: 'honey-fig-olive-oil-cake',
    name: 'Wildflower Honey & Fig Cake',
    category: 'Cakes',
    description:
      'Tender single-layer olive oil sponge finished with whipped crème fraîche, roasted black figs, and thyme blossom honey.',
    servings: 'Serves 6–8',
    price: 46.0,
    dietary: ['Eggless', 'Gluten-Free'],
    featured: false,
  },
  {
    id: 'pistachio-rose-layer-cake',
    name: 'Pistachio & Damascus Rose Cake',
    category: 'Cakes',
    description:
      'Light pistachio sponge brushed with rosewater syrup, frosted in cardamom mascarpone cream and crushed petals.',
    servings: 'Serves 8–10',
    price: 56.0,
    dietary: ['Eggless', 'Contains Nuts'],
    featured: false,
  },
  {
    id: 'espresso-pain-au-chocolat',
    name: 'Dark Espresso Pain au Chocolat',
    category: 'Pastries',
    description:
      'Feather-light sourdough lamination cradling two batons of 64% dark couverture chocolate brushed with espresso glaze.',
    servings: 'Single pastry',
    price: 6.25,
    dietary: ['Eggless'],
    featured: false,
  },
  {
    id: 'brown-butter-canele-duo',
    name: 'Brown Butter Canelé Duo',
    category: 'Pastries',
    description:
      'Caramelized Bordeaux custard pastries baked in copper molds with Tahitian vanilla bean and crisp dark beeswax shells.',
    servings: '2 pieces',
    price: 9.5,
    dietary: ['Vegetarian'],
    featured: false,
  },
  {
    id: 'dark-cocoa-sea-salt-tart',
    name: 'Bittersweet Chocolate Ganache Tart',
    category: 'Tarts',
    description:
      'Crisp buckwheat cocoa shell filled with whipped 66% dark ganache and dusted with Maldon flaky sea salt.',
    servings: 'Serves 6–8',
    price: 44.0,
    dietary: ['Eggless', 'Gluten-Free'],
    featured: false,
  },
  {
    id: 'poached-pear-frangipane-tart',
    name: 'Poached Pear & Almond Tart',
    category: 'Tarts',
    description:
      'Vanilla-poached Bosc pear halves nestled in warm almond frangipane inside a flaky brown-butter tart shell.',
    servings: 'Serves 6–8',
    price: 41.0,
    dietary: ['Contains Nuts'],
    featured: false,
  },
  {
    id: 'salted-espresso-macaron-box',
    name: 'Salted Espresso & Praline Box',
    category: 'Macarons',
    description:
      'Six rich cocoa-dusted shells enclosing roasted hazelnut praline and dark espresso caramel.',
    servings: '6 pieces',
    price: 22.0,
    dietary: ['Gluten-Free', 'Contains Nuts'],
    featured: false,
  },
  {
    id: 'champagne-white-truffle-box',
    name: 'Champagne & White Truffle Box',
    category: 'Macarons',
    description:
      'Six ivory macarons brushed with edible gold shimmer and piped with crisp sparkling-wine white chocolate ganache.',
    servings: '6 pieces',
    price: 24.0,
    dietary: ['Gluten-Free'],
    featured: false,
  },
  {
    id: 'honey-lavender-espresso-tonic',
    name: 'Honey Lavender Espresso Tonic',
    category: 'Beverages',
    description:
      'Bright double espresso floated over botanical tonic water, wildflower lavender honey syrup, and a fresh orange peel.',
    servings: '12 oz over ice',
    price: 6.75,
    dietary: ['Eggless', 'Gluten-Free'],
    featured: false,
  },
  {
    id: 'spiced-cardamom-cold-brew',
    name: 'Spiced Cardamom Cold Brew',
    category: 'Beverages',
    description:
      '18-hour slow-steeped single-origin cold brew infused with cracked green cardamom pods and topped with cold vanilla foam.',
    servings: '12 oz over ice',
    price: 6.25,
    dietary: ['Eggless', 'Gluten-Free'],
    featured: false,
  },
];

export const CUSTOM_CAKE_FLAVORS = [
  'Valrhona Dark Chocolate',
  'Bronte Pistachio & Raspberry',
  'Madagascar Vanilla Bean',
  'Piedmont Hazelnut Praline',
  'Meyer Lemon & Yuzu',
];

export const CUSTOM_CAKE_SIZES = [
  { label: '6-inch round (8–10 servings)', priceHint: 'From $68' },
  { label: '8-inch round (14–16 servings)', priceHint: 'From $96' },
  { label: '10-inch round (22–25 servings)', priceHint: 'From $132' },
  { label: 'Two-tier (36–40 servings)', priceHint: 'From $240' },
];
