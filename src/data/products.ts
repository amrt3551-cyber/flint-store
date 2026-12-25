export type Colour = {
  slug: string
  name: string
  hex: string
  images: string[]
}

export type Product = {
  id: string
  slug: string
  name: string
  category: 'hoodies' | 'jackets' | 'jeans' | 'pants'
  price: number
  compareAt?: number
  fabric: string
  fit: string
  blurb: string
  description: string
  details: string[]
  colours: Colour[]
  sizes: string[]
  badge?: string
  featured?: boolean
  model: string
  stock: Record<string, number>
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const stockFor = (seed: number) => {
  const out: Record<string, number> = {}
  SIZES.forEach((s, i) => {
    out[s] = ((seed * (i + 3) + 2) % 6) + 1
  })
  return out
}

const img = (slug: string, c: string): string[] => [`/img/p/${slug}-${c}.webp`]

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'core-hoodie',
    name: 'Core Heavyweight Hoodie',
    category: 'hoodies',
    price: 1650,
    compareAt: 1950,
    fabric: '480 GSM brushed-back cotton fleece, 100% cotton',
    fit: 'Relaxed, true to size',
    blurb: 'The 480 GSM hoodie everything else gets measured against.',
    description:
      'Cut from a dense 480 GSM loopback fleece that keeps its shape through a hundred washes. Double-layer hood, ribbed cuffs, a deep kangaroo pocket and a boxed hem that sits right on the hip.',
    details: [
      '480 GSM brushed cotton fleece',
      'Double-layer hood with flat drawcords',
      'Kangaroo pocket with bar-tacked corners',
      'Pre-shrunk, garment washed',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'brown', name: 'Brown', hex: '#482A23', images: img('core-hoodie', 'brown') },
      { slug: 'cream', name: 'Cream', hex: '#C6B6AA', images: img('core-hoodie', 'cream') },
      { slug: 'black', name: 'Black', hex: '#151418', images: img('core-hoodie', 'black') },
    ],
    sizes: SIZES,
    badge: 'Best seller',
    featured: true,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(3),
  },
  {
    id: 'p2',
    slug: 'studio-hoodie',
    name: 'Studio Box Hoodie',
    category: 'hoodies',
    price: 1750,
    fabric: '520 GSM cotton fleece with a compact face',
    fit: 'Boxy, size down for a closer fit',
    blurb: 'A wider body and a shorter length, with a hood that stands on its own.',
    description:
      'The studio cut: dropped shoulders, a square body and a hood stiff enough to hold its shape. Built on a heavier 520 GSM fleece with a smooth face so the colour reads flat and deep.',
    details: [
      '520 GSM compact cotton fleece',
      'Dropped shoulder, boxy body',
      'Self-standing hood',
      'Tonal stitch throughout',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'black', name: 'Black', hex: '#141418', images: img('studio-hoodie', 'black') },
      { slug: 'gray', name: 'Gray', hex: '#A5A4AB', images: img('studio-hoodie', 'gray') },
      { slug: 'forest-green', name: 'Forest Green', hex: '#192724', images: img('studio-hoodie', 'forest-green') },
    ],
    sizes: SIZES,
    featured: true,
    model: 'Model is 186 cm, 78 kg and wears a size L.',
    stock: stockFor(5),
  },
  {
    id: 'p3',
    slug: 'boxy-hoodie',
    name: 'Boxy Fleece Hoodie',
    category: 'hoodies',
    price: 1590,
    fabric: '440 GSM cotton-rich fleece',
    fit: 'Boxy, true to size',
    blurb: 'Lighter than the Core, still heavy enough to hold a crease.',
    description:
      'A 440 GSM fleece with a soft hand and a clean, unbroken front. The body is cut square with a straight hem, so it layers under a jacket without bunching.',
    details: [
      '440 GSM cotton-rich fleece',
      'Straight hem, square body',
      'Reinforced kangaroo pocket',
      'Ribbed cuffs and hem',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'cream', name: 'Cream', hex: '#D3C5BC', images: img('boxy-hoodie', 'cream') },
      { slug: 'black', name: 'Black', hex: '#141317', images: img('boxy-hoodie', 'black') },
      { slug: 'navy', name: 'Navy', hex: '#151829', images: img('boxy-hoodie', 'navy') },
    ],
    sizes: SIZES,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(7),
  },
  {
    id: 'p4',
    slug: 'loopback-hoodie',
    name: 'Loopback Hoodie',
    category: 'hoodies',
    price: 1690,
    fabric: '400 GSM French terry loopback',
    fit: 'Relaxed, true to size',
    blurb: 'French terry loopback: drier, lighter, and it breathes.',
    description:
      'Loopback terry on the inside, smooth on the outside. Cooler than fleece and twice as hard wearing, with a hood that drapes instead of standing up.',
    details: [
      '400 GSM French terry loopback',
      'Unbrushed interior',
      'Draped hood with twill tape',
      'Side seam pockets',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'forest-green', name: 'Forest Green', hex: '#1A2825', images: img('loopback-hoodie', 'forest-green') },
      { slug: 'gray', name: 'Gray', hex: '#ABA9B4', images: img('loopback-hoodie', 'gray') },
      { slug: 'navy', name: 'Navy', hex: '#141728', images: img('loopback-hoodie', 'navy') },
    ],
    sizes: SIZES,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(2),
  },
  {
    id: 'p5',
    slug: 'washed-hoodie',
    name: 'Washed Hoodie',
    category: 'hoodies',
    price: 1790,
    fabric: '460 GSM fleece, garment dyed and washed',
    fit: 'Relaxed, true to size',
    blurb: 'Garment dyed, then washed, so it arrives already broken in.',
    description:
      'Each piece is dyed after it is sewn, then washed twice. That is why the seams sit slightly uneven and the colour fades at the edges instead of all at once. No two are identical.',
    details: [
      '460 GSM fleece, garment dyed',
      'Double wash for a worn hand',
      'Tonal flatlock seams',
      'Fades with wear by design',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'black', name: 'Black', hex: '#131316', images: img('washed-hoodie', 'black') },
      { slug: 'gray', name: 'Gray', hex: '#ABAAB3', images: img('washed-hoodie', 'gray') },
      { slug: 'purple', name: 'Purple', hex: '#36194A', images: img('washed-hoodie', 'purple') },
    ],
    sizes: SIZES,
    badge: 'New',
    featured: true,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(4),
  },
  {
    id: 'p6',
    slug: 'full-zip-hoodie',
    name: 'Full-Zip Hoodie',
    category: 'hoodies',
    price: 1850,
    fabric: '500 GSM brushed fleece',
    fit: 'Regular, true to size',
    blurb: 'A full-zip with a two-way YKK and a hood that keeps its line.',
    description:
      'The layer you keep by the door. 500 GSM brushed fleece, a metal two-way zip, and a slightly longer body so it sits over a tee without riding up.',
    details: [
      '500 GSM brushed fleece',
      'Two-way YKK metal zip',
      'Ribbed cuffs and hem',
      'Zip-through side pockets',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'black', name: 'Black', hex: '#141417', images: img('full-zip-hoodie', 'black') },
      { slug: 'cream', name: 'Cream', hex: '#CABCB3', images: img('full-zip-hoodie', 'cream') },
      { slug: 'charcoal', name: 'Charcoal', hex: '#343339', images: img('full-zip-hoodie', 'charcoal') },
    ],
    sizes: SIZES,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(6),
  },
  {
    id: 'p7',
    slug: 'harrington-jacket',
    name: 'Harrington Jacket',
    category: 'jackets',
    price: 2350,
    compareAt: 2750,
    fabric: 'Cotton-blend twill shell, checked cotton lining',
    fit: 'Regular, sits at the hip',
    blurb: 'Six colourways, one clean shape. The jacket that finishes the fit.',
    description:
      'A short, boxy harrington in a matte cotton-blend twill with a checked lining. Ribbed hem and cuffs, a two-way zip and a collar that sits flat whether it is open or closed.',
    details: [
      'Cotton-blend twill shell',
      'Checked cotton lining',
      'Two-way YKK zip',
      'Ribbed hem and cuffs',
      'Two welt pockets',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'black', name: 'Black', hex: '#161616', images: img('harrington-jacket', 'black') },
      { slug: 'cream', name: 'Cream', hex: '#CABDB3', images: img('harrington-jacket', 'cream') },
      { slug: 'brown', name: 'Brown', hex: '#372724', images: img('harrington-jacket', 'brown') },
      { slug: 'forest-green', name: 'Forest Green', hex: '#1A2525', images: img('harrington-jacket', 'forest-green') },
      { slug: 'gray', name: 'Gray', hex: '#5B5A64', images: img('harrington-jacket', 'gray') },
      { slug: 'navy', name: 'Navy', hex: '#151A29', images: img('harrington-jacket', 'navy') },
    ],
    sizes: SIZES,
    badge: 'New',
    featured: true,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(2),
  },
  {
    id: 'p8',
    slug: 'wide-leg-denim',
    name: 'Wide Leg Denim',
    category: 'jeans',
    price: 1350,
    fabric: '13.5 oz rigid cotton denim',
    fit: 'Wide leg, high rise',
    blurb: 'Rigid 13.5 oz denim with a wide leg and a clean fall.',
    description:
      'A high-rise wide leg in rigid 13.5 oz denim that breaks in properly and keeps the crease. Straight through the thigh, wide from the knee, with a full 24 cm hem.',
    details: [
      '13.5 oz rigid cotton denim',
      'High rise, wide leg',
      '24 cm hem opening',
      'Button fly, copper hardware',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'light-blue', name: 'Light Blue', hex: '#677996', images: img('wide-leg-denim', 'light-blue') },
      { slug: 'blue', name: 'Blue', hex: '#465978', images: img('wide-leg-denim', 'blue') },
      { slug: 'washed-black', name: 'Washed Black', hex: '#262728', images: img('wide-leg-denim', 'washed-black') },
    ],
    sizes: SIZES,
    featured: true,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(5),
  },
  {
    id: 'p9',
    slug: 'wide-sweatpant',
    name: 'Wide Sweatpant',
    category: 'pants',
    price: 1150,
    fabric: '460 GSM brushed fleece',
    fit: 'Wide, elastic waist with drawcord',
    blurb: 'The hoodie, in trouser form. Same fleece, same weight.',
    description:
      'Cut from the same 460 GSM fleece as the Washed Hoodie. Wide through the leg with a deep elastic waist, an internal drawcord and a hem that stacks on the shoe.',
    details: [
      '460 GSM brushed fleece',
      'Elastic waist with flat drawcord',
      'Wide leg, stacked hem',
      'Side seam pockets',
      'Made in Egypt',
    ],
    colours: [
      { slug: 'gray', name: 'Gray', hex: '#BABAC4', images: img('wide-sweatpant', 'gray') },
      { slug: 'black', name: 'Black', hex: '#161618', images: img('wide-sweatpant', 'black') },
      { slug: 'cream', name: 'Cream', hex: '#D8D3CC', images: img('wide-sweatpant', 'cream') },
    ],
    sizes: SIZES,
    model: 'Model is 186 cm, 78 kg and wears a size M.',
    stock: stockFor(4),
  },
]

export const categories = [
  { slug: 'hoodies', name: 'Hoodies', note: '400–520 GSM fleece' },
  { slug: 'jeans', name: 'Jeans', note: 'Rigid 13.5 oz denim' },
  { slug: 'jackets', name: 'Jackets', note: 'Harrington twill' },
  { slug: 'pants', name: 'Pants', note: 'Fleece and sweat' },
] as const

export const allSizes = SIZES

export type SizeRow = {
  size: string
  chest: [number, number]
  length: [number, number]
  shoulder: [number, number]
  sleeve: [number, number]
  waist: [number, number]
}

export const sizeGuide = {
  model: 'Model is 186 cm / 78 kg and wears a size M in every piece.',
  rows: [
    { size: 'XS', chest: [96, 66], length: [62, 62], shoulder: [44, 44], sleeve: [59, 59], waist: [70, 72] },
    { size: 'S', chest: [102, 68], length: [65, 65], shoulder: [46, 46], sleeve: [60, 60], waist: [74, 76] },
    { size: 'M', chest: [108, 70], length: [68, 68], shoulder: [48, 48], sleeve: [61, 61], waist: [78, 80] },
    { size: 'L', chest: [114, 72], length: [71, 71], shoulder: [50, 50], sleeve: [62, 62], waist: [82, 84] },
    { size: 'XL', chest: [120, 74], length: [73, 73], shoulder: [52, 52], sleeve: [63, 63], waist: [86, 88] },
    { size: 'XXL', chest: [126, 76], length: [75, 75], shoulder: [54, 54], sleeve: [64, 64], waist: [90, 92] },
  ] as SizeRow[],
  columns: [
    { key: 'chest', label: 'Chest', hint: 'Half chest, pit to pit' },
    { key: 'length', label: 'Body length', hint: 'High point of shoulder to hem' },
    { key: 'shoulder', label: 'Shoulder', hint: 'Seam to seam' },
    { key: 'sleeve', label: 'Sleeve', hint: 'Shoulder seam to cuff' },
    { key: 'waist', label: 'Waist', hint: 'Relaxed waistband' },
  ],
}
