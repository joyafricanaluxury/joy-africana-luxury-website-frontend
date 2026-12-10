export const CATEGORIES = [
  {
    id: 'clothes',
    name: 'Clothes',
    slug: 'clothes',
    subtitle: 'Dresses, Tailoring & Silk',
    subCategories: [
      'Dresses',
      'Two-Piece Sets',
      'Tops & Corsets',
      'Trousers & Skirts',
      'Evening & Occasion',
    ],
    description:
      'Fluid silk slip dresses, sculpted eveningwear, and sharp tailoring crafted for effortless poise.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'shoes',
    name: 'Shoes',
    slug: 'shoes',
    subtitle: 'Heels, Mules & Sandals',
    subCategories: [
      'Heels & Stilettos',
      'Sandals',
      'Mules & Slides',
      'Evening Heels',
    ],
    description:
      'Architectural stilettos, pointed mules, and satin ankle-tie sandals designed to elongate every stride.',
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bags',
    name: 'Bags',
    slug: 'bags',
    subtitle: 'Clutches & Structured Leather',
    subCategories: [
      'Top-Handle Bags',
      'Clutches & Evening Bags',
      'Crossbody & Shoulder',
      'Mini Bags',
    ],
    description:
      'Structured top-handle minis, quilted evening clutches, and timeless leather silhouettes.',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'jewelry',
    name: 'Jewelry',
    slug: 'jewelry',
    subtitle: 'Pearls, Silver & Sculpted Pieces',
    subCategories: [
      'Earrings',
      'Necklaces & Chokers',
      'Bracelets & Cuffs',
      'Bridal & Statement',
    ],
    description:
      'Luminous freshwater pearls, herringbone chains, and sculpted cuffs for refined finishing.',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'body-glue',
    name: 'Body Glue',
    slug: 'body-glue',
    subtitle: 'Invisible Hold & Fashion Tape',
    subCategories: [
      'Waterproof Hold',
      'Sensitive Skin',
      'Travel & Touch-Up',
      'Heavy-Duty Styling',
    ],
    description:
      'Couture-grade invisible adhesives and gentle skin-safe tapes that keep every neckline secure.',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
];

export const SUB_CATEGORIES = [
  // Clothes
  {
    id: 'dresses',
    slug: 'dresses',
    name: 'Dresses',
    parentCategory: 'Clothes',
    parentCategorySlug: 'clothes',
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'two-piece-sets',
    slug: 'two-piece-sets',
    name: 'Two-Piece Sets',
    parentCategory: 'Clothes',
    parentCategorySlug: 'clothes',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tops-and-corsets',
    slug: 'tops-and-corsets',
    name: 'Tops & Corsets',
    parentCategory: 'Clothes',
    parentCategorySlug: 'clothes',
    image:
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'trousers-and-skirts',
    slug: 'trousers-and-skirts',
    name: 'Trousers & Skirts',
    parentCategory: 'Clothes',
    parentCategorySlug: 'clothes',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'evening-and-occasion',
    slug: 'evening-and-occasion',
    name: 'Evening & Occasion',
    parentCategory: 'Clothes',
    parentCategorySlug: 'clothes',
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80',
  },

  // Shoes
  {
    id: 'heels-and-stilettos',
    slug: 'heels-and-stilettos',
    name: 'Heels & Stilettos',
    parentCategory: 'Shoes',
    parentCategorySlug: 'shoes',
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sandals',
    slug: 'sandals',
    name: 'Sandals',
    parentCategory: 'Shoes',
    parentCategorySlug: 'shoes',
    image:
      'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mules-and-slides',
    slug: 'mules-and-slides',
    name: 'Mules & Slides',
    parentCategory: 'Shoes',
    parentCategorySlug: 'shoes',
    image:
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'evening-heels',
    slug: 'evening-heels',
    name: 'Evening Heels',
    parentCategory: 'Shoes',
    parentCategorySlug: 'shoes',
    image:
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=80',
  },

  // Bags
  {
    id: 'top-handle-bags',
    slug: 'top-handle-bags',
    name: 'Top-Handle Bags',
    parentCategory: 'Bags',
    parentCategorySlug: 'bags',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'clutches-and-evening-bags',
    slug: 'clutches-and-evening-bags',
    name: 'Clutches & Evening Bags',
    parentCategory: 'Bags',
    parentCategorySlug: 'bags',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'crossbody-and-shoulder',
    slug: 'crossbody-and-shoulder',
    name: 'Crossbody & Shoulder',
    parentCategory: 'Bags',
    parentCategorySlug: 'bags',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mini-bags',
    slug: 'mini-bags',
    name: 'Mini Bags',
    parentCategory: 'Bags',
    parentCategorySlug: 'bags',
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
  },

  // Jewelry
  {
    id: 'earrings',
    slug: 'earrings',
    name: 'Earrings',
    parentCategory: 'Jewelry',
    parentCategorySlug: 'jewelry',
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'necklaces-and-chokers',
    slug: 'necklaces-and-chokers',
    name: 'Necklaces & Chokers',
    parentCategory: 'Jewelry',
    parentCategorySlug: 'jewelry',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bracelets-and-cuffs',
    slug: 'bracelets-and-cuffs',
    name: 'Bracelets & Cuffs',
    parentCategory: 'Jewelry',
    parentCategorySlug: 'jewelry',
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bridal-and-statement',
    slug: 'bridal-and-statement',
    name: 'Bridal & Statement',
    parentCategory: 'Jewelry',
    parentCategorySlug: 'jewelry',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
  },

  // Body Glue
  {
    id: 'waterproof-hold',
    slug: 'waterproof-hold',
    name: 'Waterproof Hold',
    parentCategory: 'Body Glue',
    parentCategorySlug: 'body-glue',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sensitive-skin',
    slug: 'sensitive-skin',
    name: 'Sensitive Skin',
    parentCategory: 'Body Glue',
    parentCategorySlug: 'body-glue',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'travel-and-touch-up',
    slug: 'travel-and-touch-up',
    name: 'Travel & Touch-Up',
    parentCategory: 'Body Glue',
    parentCategorySlug: 'body-glue',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'heavy-duty-styling',
    slug: 'heavy-duty-styling',
    name: 'Heavy-Duty Styling',
    parentCategory: 'Body Glue',
    parentCategorySlug: 'body-glue',
    image:
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80',
  },
];

export const PRODUCTS = [
  // CLOTHES (5)
  {
    id: 'adanna-silk-slip-dress',
    slug: 'adanna-silk-slip-dress',
    name: 'Adanna Draped Silk Slip Dress',
    category: 'Clothes',
    categorySlug: 'clothes',
    subCategories: ['Dresses', 'Evening & Occasion'],
    price: 145000,
    fallbackPrice: 145000,
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Bias-cut mulberry silk slip dress with a delicate cowl neckline and fluid floor-skimming drape.',
    colors: [
      {
        name: 'Obsidian Black',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Ivory',
        hex: '#F5F3EE',
        image:
          'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Champagne',
        hex: '#D8CFC2',
        image:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
      },
    ],
    variantPrices: {
      'Ivory|XL': 152000,
      'Champagne|L': 150000,
    },
    defaultInStock: true,
    variants: {
      'Ivory|XL': { price: 152000, inStock: false },
      'Champagne|L': { price: 150000, inStock: true },
    },
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'sculpted-satin-maxi-dress',
    slug: 'sculpted-satin-maxi-dress',
    name: 'Sculpted Satin Maxi Dress',
    category: 'Clothes',
    categorySlug: 'clothes',
    subCategories: ['Dresses', 'Evening & Occasion'],
    price: 168000,
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Lustrous liquid-satin evening gown tailored with a contoured waist and subtle back slit.',
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Pearl', hex: '#F4F2ED' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 'tailored-noir-blazer-dress',
    slug: 'tailored-noir-blazer-dress',
    name: 'Tailored Noir Blazer Dress',
    category: 'Clothes',
    categorySlug: 'clothes',
    subCategories: ['Dresses', 'Two-Piece Sets', 'Evening & Occasion'],
    price: 185000,
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Double-breasted crepe blazer dress with sharp satin lapels and a cinched feminine silhouette.',
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Ivory', hex: '#F5F3EE' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'draped-silk-corset-top',
    slug: 'draped-silk-corset-top',
    name: 'Draped Silk Corset Top',
    category: 'Clothes',
    categorySlug: 'clothes',
    subCategories: ['Tops & Corsets', 'Evening & Occasion'],
    price: 92000,
    image:
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Structured boned bodice wrapped in soft-touch silk with a sweetheart neckline.',
    colors: [
      { name: 'Ivory', hex: '#F5F3EE' },
      { name: 'Obsidian Black', hex: '#0A0A0A' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: false,
    isBestSeller: false,
  },
  {
    id: 'high-waist-wide-leg-trousers',
    slug: 'high-waist-wide-leg-trousers',
    name: 'High-Waist Wide-Leg Trousers',
    category: 'Clothes',
    categorySlug: 'clothes',
    subCategories: ['Trousers & Skirts', 'Two-Piece Sets'],
    price: 112000,
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Fluid pleated trousers cut from Italian-weight crepe for an elongated, tailored drape.',
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Bone', hex: '#EAE6DF' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: false,
    isBestSeller: false,
  },

  // SHOES (4)
  {
    id: 'amara-strappy-heels',
    slug: 'amara-strappy-heels',
    name: 'Amara Strappy Satin Sandals',
    category: 'Shoes',
    categorySlug: 'shoes',
    subCategories: ['Sandals', 'Heels & Stilettos', 'Evening Heels'],
    price: 118000,
    image:
      'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Minimalist wrap-around satin sandals set on a slender 95mm stiletto heel.',
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Bone', hex: '#EAE6DF' },
    ],
    sizes: ['37', '38', '39', '40', '41'],
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 'crystal-strap-stiletto-heels',
    slug: 'crystal-strap-stiletto-heels',
    name: 'Crystal-Strap Stiletto Heels',
    category: 'Shoes',
    categorySlug: 'shoes',
    subCategories: ['Heels & Stilettos', 'Evening Heels'],
    price: 138000,
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Delicate pavé crystal ankle straps paired with a sleek pointed-toe leather sole.',
    colors: [
      { name: 'Silver', hex: '#C4C7CE' },
      { name: 'Obsidian Black', hex: '#0A0A0A' },
    ],
    sizes: ['37', '38', '39', '40', '41'],
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'minimalist-pointed-mule-heels',
    slug: 'minimalist-pointed-mule-heels',
    name: 'Minimalist Pointed Mule Heels',
    category: 'Shoes',
    categorySlug: 'shoes',
    subCategories: ['Mules & Slides', 'Heels & Stilettos'],
    price: 105000,
    image:
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Slip-on architectural mules crafted in supple calfskin with a sculpted kitten heel.',
    colors: [
      { name: 'Bone', hex: '#EAE6DF' },
      { name: 'Obsidian Black', hex: '#0A0A0A' },
    ],
    sizes: ['37', '38', '39', '40', '41'],
    isNew: false,
    isBestSeller: false,
  },
  {
    id: 'noire-pointed-slingbacks',
    slug: 'noire-pointed-slingbacks',
    name: 'Noire Pointed-Toe Slingbacks',
    category: 'Shoes',
    categorySlug: 'shoes',
    subCategories: ['Heels & Stilettos', 'Evening Heels'],
    price: 125000,
    image:
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Classic pointed-toe slingbacks finished with a cushioned footbed for all-evening comfort.',
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Ivory', hex: '#F5F3EE' },
    ],
    sizes: ['37', '38', '39', '40', '41'],
    isNew: true,
    isBestSeller: false,
  },

  // BAGS (3)
  {
    id: 'zuri-structured-mini-bag',
    slug: 'zuri-structured-mini-bag',
    name: 'Zuri Structured Leather Mini Bag',
    category: 'Bags',
    categorySlug: 'bags',
    subCategories: ['Top-Handle Bags', 'Mini Bags', 'Crossbody & Shoulder'],
    price: 165000,
    fallbackPrice: 165000,
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Box-structured top-handle mini bag in full-grain leather with a detachable crossbody strap.',
    colors: [
      {
        name: 'Obsidian Black',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Bone',
        hex: '#EAE6DF',
        image:
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Taupe',
        hex: '#9E9689',
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
      },
    ],
    variantPrices: {
      Bone: 170000,
    },
    defaultInStock: true,
    variants: {
      Bone: { price: 170000, inStock: true },
      Taupe: { inStock: false },
    },
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'quilted-chain-evening-clutch',
    slug: 'quilted-chain-evening-clutch',
    name: 'Quilted Chain Evening Clutch',
    category: 'Bags',
    categorySlug: 'bags',
    subCategories: ['Clutches & Evening Bags', 'Crossbody & Shoulder'],
    price: 142000,
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Diamond-quilted lambskin clutch featuring a polished silver-tone snake chain.',
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Pearl', hex: '#F4F2ED' },
    ],
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 'sculpted-ivory-mini-tote',
    slug: 'sculpted-ivory-mini-tote',
    name: 'Sculpted Ivory Mini Tote',
    category: 'Bags',
    categorySlug: 'bags',
    subCategories: ['Top-Handle Bags', 'Mini Bags'],
    price: 178000,
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Clean-lined architectural tote with magnetic closure and suede-lined interior.',
    colors: [
      { name: 'Ivory', hex: '#F5F3EE' },
      { name: 'Obsidian Black', hex: '#0A0A0A' },
    ],
    isNew: false,
    isBestSeller: false,
  },

  // JEWELRY (3)
  {
    id: 'pearl-sculpted-drop-earrings',
    slug: 'pearl-sculpted-drop-earrings',
    name: 'Sculpted Pearl & Silver Drop Earrings',
    category: 'Jewelry',
    categorySlug: 'jewelry',
    subCategories: ['Earrings', 'Bridal & Statement'],
    price: 48000,
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Baroque freshwater pearls suspended from hand-polished sterling silver drops.',
    colors: [
      { name: 'Pearl', hex: '#F4F2ED' },
      { name: 'Silver', hex: '#C4C7CE' },
    ],
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'layered-herringbone-choker',
    slug: 'layered-herringbone-choker',
    name: 'Layered Herringbone Choker',
    category: 'Jewelry',
    categorySlug: 'jewelry',
    subCategories: ['Necklaces & Chokers', 'Bridal & Statement'],
    price: 64000,
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Liquid-smooth double-strand herringbone chain that rests effortlessly along the collarbone.',
    colors: [
      { name: 'Silver', hex: '#C4C7CE' },
      { name: 'Champagne', hex: '#D8CFC2' },
    ],
    isNew: false,
    isBestSeller: false,
  },
  {
    id: 'sculpted-cuff-bracelet',
    slug: 'sculpted-cuff-bracelet',
    name: 'Sculpted Cuff Bracelet',
    category: 'Jewelry',
    categorySlug: 'jewelry',
    subCategories: ['Bracelets & Cuffs'],
    price: 52000,
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Minimalist open cuff with a mirror-polished finish, crafted for solo or stacked wear.',
    colors: [
      { name: 'Silver', hex: '#C4C7CE' },
      { name: 'Obsidian Black', hex: '#0A0A0A' },
    ],
    isNew: false,
    isBestSeller: false,
  },

  // BODY GLUE (3)
  {
    id: 'invisible-hold-body-glue',
    slug: 'invisible-hold-body-glue',
    name: 'Invisible-Hold Couture Body Glue',
    category: 'Body Glue',
    categorySlug: 'body-glue',
    subCategories: ['Waterproof Hold', 'Heavy-Duty Styling'],
    price: 22500,
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Sweat-resistant, invisible-dry roll-on adhesive engineered to keep plunging necklines and straps in place.',
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'sensitive-skin-fashion-adhesive',
    slug: 'sensitive-skin-fashion-adhesive',
    name: 'Gentle Sensitive-Skin Fashion Adhesive',
    category: 'Body Glue',
    categorySlug: 'body-glue',
    subCategories: ['Sensitive Skin', 'Waterproof Hold'],
    price: 24000,
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Hypoallergenic, latex-free body adhesive formulated for delicate skin and sheer fabrics.',
    isNew: false,
    isBestSeller: false,
  },
  {
    id: 'travel-touchup-body-glue',
    slug: 'travel-touchup-body-glue',
    name: 'Travel Touch-Up Body Glue Roll-On',
    category: 'Body Glue',
    categorySlug: 'body-glue',
    subCategories: ['Travel & Touch-Up', 'Sensitive Skin'],
    price: 16500,
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Clutch-sized precision roll-on adhesive for effortless on-the-go wardrobe security.',
    isNew: true,
    isBestSeller: false,
  },
];

export const formatNaira = (amount) => {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
};
