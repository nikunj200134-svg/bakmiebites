export interface NutritionHighlight {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  id: string;
  name: string;
  flavour: string;
  tagline: string;
  tag: string;
  bgColor: string;
  accentTint: string;
  textColor: string;
  image: string;
  images: string[];
  badges: string[];
  highlights: string[];
  description: string;
  ingredients: string;
  allergen?: string;
  storage?: string;
  nutritionProfile: NutritionHighlight[];
  tastesFeelsDoes: {
    tastesTitle: string;
    tastesDesc: string;
    feelsTitle: string;
    feelsDesc: string;
    doesTitle: string;
    doesDesc: string;
  };
  related: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'peri-peri',
    id: 'peri-peri',
    name: 'BAKMIEBITES POPCORN',
    flavour: 'PERI PERI',
    tagline: 'Big Crunch. Bold Peri Peri. Crunch With a Kick!',
    tag: 'NEW',
    bgColor: 'var(--orange-red)',
    accentTint: '#FFF4EA',
    textColor: 'var(--orange-red)',
    image: '/images/products/peri-peri-pack-front.webp',
    images: [
      '/images/products/peri-peri-pack-front.webp',
      '/images/products/peri-peri-pack-back.webp',
      '/images/products/pexels-sarah-rosado-1025745902-39816189.webp',
      '/images/products/pexels-helloaesthe-8652476.webp',
    ],
    badges: ['NO PALM OIL', 'RICH IN FIBRE', 'WHOLE GRAIN'],
    highlights: ['No Palm Oil', 'Rich in Fibre', 'Gluten Free • Non-GMO'],
    description:
      'Unlike mass-produced snacks, our Peri Peri Gourmet Popcorn is carefully prepared in small batches at home to ensure exceptional freshness, flavour and crunch. Made from premium whole-grain NON-GMO corn and edible sunflower oil—trans fat free with zero compromises.',
    ingredients:
      'Corn, edible sunflower oil, onion, garlic, dry mango, ginger powder, oregano powder, salt, chilli, spices and condiments, acidity regulator (INS 330), flavour enhancer (INS 621), permitted natural colour(s). Allergen Declaration: May Contain Milk.',
    allergen: 'May Contain Milk',
    storage:
      'Store in a cool, dry place away from direct sunlight. Do not consume if the pack is damaged or tampered with.',
    nutritionProfile: [
      { label: 'Grain Base', value: 'Whole-Grain Non-GMO Corn' },
      { label: 'Cooking Oil', value: 'Edible Sunflower Oil' },
      { label: 'Dietary Fibre', value: 'Rich in Natural Fibre' },
      { label: 'Fat & Palm Oil', value: 'Trans Fat Free · No Palm Oil' },
      { label: 'Allergen Declaration', value: 'May Contain Milk' },
      { label: 'Craft Standard', value: 'Small Batch + Made at Home' },
    ],
    tastesFeelsDoes: {
      tastesTitle: 'BIG CRUNCH. BOLD PERI PERI.',
      tastesDesc:
        'Chilli, roasted garlic, onion, dry mango, ginger, and oregano delivering crunch with a kick!',
      feelsTitle: 'FEELS LIGHT & CRISPY',
      feelsDesc: 'Popped in edible sunflower oil, trans fat free with zero palm oil.',
      doesTitle: 'WHOLE-GRAIN GOODNESS',
      doesDesc: 'Non-GMO, gluten-free whole-grain corn rich in dietary fibre with no compromises.',
    },
    related: ['tangy-tomato', 'cheddar-cheese', 'variety-trio'],
  },
  {
    slug: 'tangy-tomato',
    id: 'tangy-tomato',
    name: 'BAKMIEBITES POPCORN',
    flavour: 'TANGY TOMATO',
    tagline: 'Sun-ripened tomatoes meets zesty Indian chaat spices.',
    tag: 'POPULAR',
    bgColor: 'var(--lilac)',
    accentTint: '#F7F2FA',
    textColor: 'var(--orange-red)',
    image: '/images/products/pexels-75310099-9082450.webp',
    images: [
      '/images/products/pexels-75310099-9082450.webp',
      '/images/products/pexels-irina-2159736725-39286240.webp',
      '/images/products/pexels-irina-2159736725-39286241.webp',
      '/images/hero/pexels-tima-miroshnichenko-7991162.webp',
    ],
    badges: ['NO PALM OIL', 'RICH IN FIBRE', 'WHOLE GRAIN'],
    highlights: ['No Palm Oil', 'Rich in Fibre', 'Gluten Free • Non-GMO'],
    description:
      'Juicy, sun-drenched tomatoes blended with tangy chaat spices and Himalayan rock salt. Carefully prepared in small batches at home using whole-grain Non-GMO corn and edible sunflower oil.',
    ingredients:
      'Corn, edible sunflower oil, Tangy Tomato Seasoning [Tomato Powder, Raw Cane Sugar, Black Salt, Cumin Powder, Dry Mango (Amchur), Acidity Regulator (INS 330), Spices and Condiments, Permitted Natural Colour(s)]. Zero Palm Oil.',
    allergen: 'Prepared in a facility that handles milk ingredients.',
    storage:
      'Store in a cool, dry place away from direct sunlight. Do not consume if the pack is damaged or tampered with.',
    nutritionProfile: [
      { label: 'Grain Base', value: 'Whole-Grain Non-GMO Corn' },
      { label: 'Cooking Oil', value: 'Edible Sunflower Oil' },
      { label: 'Dietary Fibre', value: 'Rich in Natural Fibre' },
      { label: 'Fat & Palm Oil', value: 'Trans Fat Free · No Palm Oil' },
      { label: 'Dietary Profile', value: 'Vegetarian & Gluten-Free Grain' },
      { label: 'Craft Standard', value: 'Small Batch + Made at Home' },
    ],
    tastesFeelsDoes: {
      tastesTitle: 'TASTES TANGY & SWEET',
      tastesDesc:
        'Sun-dried tomatoes paired with desi amchur and chaat seasonings for an addictive tang.',
      feelsTitle: 'FEELS REFRESHING',
      feelsDesc:
        'Lightly seasoned and popped without palm oil for a clean mouthfeel and crisp snap.',
      doesTitle: 'DOES GOOD FOR DIGESTION',
      doesDesc: 'High-fibre whole grains that support comfortable digestion and lasting satiety.',
    },
    related: ['peri-peri', 'cheddar-cheese', 'variety-trio'],
  },
  {
    slug: 'cheddar-cheese',
    id: 'cheddar-cheese',
    name: 'BAKMIEBITES POPCORN',
    flavour: 'CHEESE BURST',
    tagline: 'Rich aged cheddar burst coating every single fluffy kernel.',
    tag: 'BEST SELLER',
    bgColor: 'var(--green)',
    accentTint: '#F2F8ED',
    textColor: 'var(--yellow)',
    image: '/images/products/pexels-dan-danu-2163473396-39801911.webp',
    images: [
      '/images/products/pexels-dan-danu-2163473396-39801911.webp',
      '/images/products/pexels-elsa-olofsson-3357043-5331317.webp',
      '/images/products/pexels-keegan-evans-10986-57043.webp',
      '/images/hero/pexels-kubranurcakiroglu-39215867.webp',
    ],
    badges: ['NO PALM OIL', 'RICH IN FIBRE', 'WHOLE GRAIN'],
    highlights: ['No Palm Oil', 'Rich in Fibre', 'Gluten Free • Non-GMO'],
    description:
      'Golden aged cheddar Cheese Burst seasoning gently dusted in small batches over extra-large Non-GMO butterfly corn kernels. Velvety, savoury, and intensely satisfying for movie sessions.',
    ingredients:
      'Corn, edible sunflower oil, Cheese Burst Seasoning [Milk Solids, Aged Cheddar Cheese Powder, Onion Powder, Natural Seasoning Extracts, Salt, Acidity Regulator]. Allergen Declaration: Contains Milk. Zero Palm Oil.',
    allergen: 'Contains Milk',
    storage:
      'Store in a cool, dry place away from direct sunlight. Do not consume if the pack is damaged or tampered with.',
    nutritionProfile: [
      { label: 'Grain Base', value: 'Whole-Grain Non-GMO Corn' },
      { label: 'Cooking Oil', value: 'Edible Sunflower Oil' },
      { label: 'Dietary Fibre', value: 'Rich in Natural Fibre' },
      { label: 'Fat & Palm Oil', value: 'Trans Fat Free · No Palm Oil' },
      { label: 'Allergen Declaration', value: 'Contains Milk' },
      { label: 'Craft Standard', value: 'Small Batch + Made at Home' },
    ],
    tastesFeelsDoes: {
      tastesTitle: 'TASTES RICH & SAVOURY',
      tastesDesc: 'Deep aged cheddar warmth with a buttery aroma that fills the room upon opening.',
      feelsTitle: 'FEELS MELT-IN-MOUTH',
      feelsDesc: 'Fluffy large kernels that dissolve cleanly without annoying unpopped hulls.',
      doesTitle: 'DOES DELIVER REAL ENERGY',
      doesDesc:
        'Packed with whole-grain sustenance and satisfying protein to crush afternoon hunger.',
    },
    related: ['peri-peri', 'tangy-tomato', 'variety-trio'],
  },
  {
    slug: 'variety-trio',
    id: 'variety-trio',
    name: 'BAKMIEBITES POPCORN',
    flavour: 'VARIETY 3-PACK',
    tagline: 'All 3 signature flavours in one supreme crunch box.',
    tag: 'TRIO PACK',
    bgColor: 'var(--sky)',
    accentTint: '#EEF9FC',
    textColor: 'var(--teal)',
    image: '/images/products/pexels-john-booth-70201160-8610548.webp',
    images: [
      '/images/products/pexels-john-booth-70201160-8610548.webp',
      '/images/products/peri-peri-pack-front.webp',
      '/images/products/pexels-75310099-9082450.webp',
      '/images/products/pexels-dan-danu-2163473396-39801911.webp',
    ],
    badges: ['NO PALM OIL', 'RICH IN FIBRE', 'WHOLE GRAIN'],
    highlights: ['No Palm Oil', 'Rich in Fibre', 'Small Batch • Made at Home'],
    description:
      'Can’t pick just one? The Ultimate BakmieBites Sampler includes Peri Peri, Tangy Tomato, and Cheese Burst. Handcrafted in small batches at home with zero palm oil.',
    ingredients:
      'Contains Peri Peri Popcorn, Tangy Tomato Popcorn, and Cheese Burst Popcorn pouches. Made with Whole-Grain Non-GMO Corn, Edible Sunflower Oil, and Real Spices. Allergen Declaration: Contains / May Contain Milk.',
    allergen: 'Contains / May Contain Milk',
    storage:
      'Store in a cool, dry place away from direct sunlight. Do not consume if any pack is damaged or tampered with.',
    nutritionProfile: [
      { label: 'Grain Base', value: 'Whole-Grain Non-GMO Corn' },
      { label: 'Cooking Oil', value: 'Edible Sunflower Oil' },
      { label: 'Dietary Fibre', value: 'Rich in Natural Fibre' },
      { label: 'Fat & Palm Oil', value: 'Trans Fat Free · No Palm Oil' },
      { label: 'Allergen Declaration', value: 'Contains / May Contain Milk' },
      { label: 'Craft Standard', value: 'Small Batch + Made at Home' },
    ],
    tastesFeelsDoes: {
      tastesTitle: 'EVERY CRAVING COVERED',
      tastesDesc: 'From bold Peri Peri to zesty Tangy Tomato and creamy Cheese Burst.',
      feelsTitle: 'ALWAYS FRESH & CRISP',
      feelsDesc: 'Small-batch sealed pouches to lock in maximum crunchiness.',
      doesTitle: 'PERFECT FOR SHARING',
      doesDesc: 'Great for gifting, weekend hangouts, road trips, and movie nights with friends.',
    },
    related: ['peri-peri', 'tangy-tomato', 'cheddar-cheese'],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProducts(): ProductItem[] {
  return PRODUCTS;
}
