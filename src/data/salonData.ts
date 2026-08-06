import { Service, Specialist, GalleryItem } from '../types';

// Local generated image assets
import heroSalonImg from '../assets/images/bloom_hero_salon_1785948940954.jpg';
import floralHairImg from '../assets/images/floral_botanical_salon_1785948955708.jpg';

export { heroSalonImg, floralHairImg };

export const SERVICES_DATA: Service[] = [
  // HAIR
  {
    id: 'h1',
    name: 'Organic Gloss & Cut',
    category: 'Hair',
    durationMinutes: 75,
    price: 135,
    description: 'Custom organic essential oil scalp massage, precision dry-cut, and a glossy rose-water shine seal treatment.',
    tags: ['Signature', 'Organic', 'Best Seller'],
    isPopular: true,
    isOrganic: true,
  },
  {
    id: 'h2',
    name: 'Floral Balayage & Tonal Glaze',
    category: 'Hair',
    durationMinutes: 150,
    price: 245,
    description: 'Hand-painted sun-kissed dimensional highlights with ammonia-free gentle organic bleach and soft pearlescent glaze.',
    tags: ['Color', 'Low Maintenance'],
    isPopular: true,
    isOrganic: true,
  },
  {
    id: 'h3',
    name: 'Wild Jasmine Scalp Detox Ritual',
    category: 'Hair',
    durationMinutes: 60,
    price: 95,
    description: 'Exfoliating sea salt & jasmine bud scalp scrub, steam hydration therapy, and blow-dry styling.',
    tags: ['Scalp Care', 'Wellness'],
    isOrganic: true,
  },
  {
    id: 'h4',
    name: 'Petal Soft Silk Blowout',
    category: 'Hair',
    durationMinutes: 45,
    price: 65,
    description: 'Wash with chamomile shampoo, heat defense thermal infusion, and bouncy voluminous floral finish.',
    tags: ['Quick Glam', 'Styling'],
  },

  // NAILS
  {
    id: 'n1',
    name: 'Pressed Flower Gel Mani',
    category: 'Nails',
    durationMinutes: 60,
    price: 85,
    description: 'Handcrafted nail art featuring real micro dried blossoms embedded into non-toxic builder gel.',
    tags: ['Signature', 'Hand Art'],
    isPopular: true,
  },
  {
    id: 'n2',
    name: 'Rose & Honey Milk Spa Pedicure',
    category: 'Nails',
    durationMinutes: 60,
    price: 90,
    description: 'Warm organic coconut milk foot soak with real rose petals, honey sugar scrub, and deep heel hydration.',
    tags: ['Relaxation', 'Organic'],
    isOrganic: true,
  },
  {
    id: 'n3',
    name: 'Soft Velvet Pearl Manicure',
    category: 'Nails',
    durationMinutes: 45,
    price: 60,
    description: 'Minimalist glass-nail effect with subtle iridescent chrome shift and cuticle hydration oil.',
    tags: ['Minimalist', 'Trending'],
  },

  // SKIN
  {
    id: 's1',
    name: 'Bloom Dewy Organic Facial',
    category: 'Skin',
    durationMinutes: 75,
    price: 155,
    description: 'Deep double cleanse, hibiscus enzyme exfoliation, cold rose quartz roller massage, and hydration veil.',
    tags: ['Signature', 'Glow'],
    isPopular: true,
    isOrganic: true,
  },
  {
    id: 's2',
    name: 'Chilled Chamomile & Gua Sha Lift',
    category: 'Skin',
    durationMinutes: 60,
    price: 130,
    description: 'Lymphatic drainage facial sculpt using jade gua sha tools and anti-inflammatory organic chamomile serum.',
    tags: ['Sculpting', 'Anti-Puff'],
    isOrganic: true,
  },
  {
    id: 's3',
    name: 'Micro-Derm Peel & LED Light Therapy',
    category: 'Skin',
    durationMinutes: 90,
    price: 185,
    description: 'Gentle resurfacing treatment paired with therapeutic red LED light to stimulate collagen and refine texture.',
    tags: ['Clinical', 'Results-Driven'],
  },

  // LASH & BROW
  {
    id: 'lb1',
    name: 'Eucalyptus Lash Lift & Organic Tint',
    category: 'Lash & Brow',
    durationMinutes: 50,
    price: 95,
    description: 'Semi-permanent lash curl infused with keratin and eucalyptus strengthening oil for wide-awake eyes.',
    tags: ['Low Maintenance', 'Popular'],
    isPopular: true,
  },
  {
    id: 'lb2',
    name: 'Feathered Brow Lamination & Sculpt',
    category: 'Lash & Brow',
    durationMinutes: 60,
    price: 110,
    description: 'Reshaping unruly brow hairs into full, fluffy symmetry with custom organic tinting.',
    tags: ['Brows', 'Trending'],
  },

  // BRIDAL
  {
    id: 'b1',
    name: 'The Blooming Bride Full Suite',
    category: 'Bridal',
    durationMinutes: 240,
    price: 480,
    description: 'Includes trial & wedding day bridal hair design, glowing skin preparation, floral nail art, and complimentary glass of chilled sparkling prosecco.',
    tags: ['Luxury', 'All-Inclusive'],
    isPopular: true,
  },
  {
    id: 'b2',
    name: 'Bridal Party Glam Package (Per Person)',
    category: 'Bridal',
    durationMinutes: 120,
    price: 195,
    description: 'Custom bridesmaid updo or textured waves, soft focus glow makeup, and mini champagne toast.',
    tags: ['Group', 'Celebration'],
  },
];

export const SPECIALISTS_DATA: Specialist[] = [
  {
    id: 'sp1',
    name: 'Flora Vance',
    title: 'Founder & Master Creative Hair Director',
    bio: 'With 12+ years in Paris & New York fashion weeks, Flora specializes in effortless organic balayage, organic hair health, and romantic wedding hair styling.',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    rating: 4.98,
    reviewCount: 342,
    specialties: ['Hair', 'Bridal'],
    availableDays: [1, 2, 3, 4, 5],
  },
  {
    id: 'sp2',
    name: 'Rose Lin',
    title: 'Senior Organic Nail Artist',
    bio: 'Rose is famous for her intricate dried floral nail art and non-toxic Japanese gel manicure techniques that preserve nail integrity.',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
    rating: 4.95,
    reviewCount: 218,
    specialties: ['Nails'],
    availableDays: [2, 3, 4, 5, 6],
  },
  {
    id: 'sp3',
    name: 'Chloe Bloom',
    title: 'Lead Holistic Esthetician',
    bio: 'Certified herbalist and master esthetician skilled in organic facial reflexology, gua sha facial sculpting, and holistic glowing skin treatments.',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    rating: 4.99,
    reviewCount: 412,
    specialties: ['Skin'],
    availableDays: [1, 3, 4, 5, 6],
  },
  {
    id: 'sp4',
    name: 'Willow Reed',
    title: 'Lash Specialist & Brow Architect',
    bio: 'Precision-driven artist focused on natural feathered brow laminations and damage-free lash lifts with natural keratin seals.',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop',
    rating: 4.92,
    reviewCount: 184,
    specialties: ['Lash & Brow', 'Bridal'],
    availableDays: [0, 2, 4, 5, 6],
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Bohemian Floral Braid with Dried Blossoms',
    category: 'Hair',
    imageUrl: floralHairImg,
    description: 'Soft textured fishtail braid adorned with hand-picked gypsophila and pale pink rose buds.',
    specialistName: 'Flora Vance',
    tags: ['Hair Styling', 'Floral Art', 'Bridal'],
  },
  {
    id: 'g2',
    title: 'Pressed Wildflower Milky Gel Nails',
    category: 'Nails',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop',
    description: 'Translucent milky gel base with hand-placed micro cornflowers and gold leaf accents.',
    specialistName: 'Rose Lin',
    tags: ['Nail Art', 'Floral Gel', 'Gold Leaf'],
  },
  {
    id: 'g3',
    title: 'Rose Quartz Dewy Glow Facial Result',
    category: 'Skin',
    imageUrl: 'https://images.unsplash.com/photo-1512290900676-26c27623223f?q=80&w=800&auto=format&fit=crop',
    description: 'Immediate post-facial radiance achieved with cold pressed rosehip serum and gua sha contours.',
    specialistName: 'Chloe Bloom',
    tags: ['Hydrated Skin', 'Natural Glow'],
  },
  {
    id: 'g4',
    title: 'Pearlescent Honey Balayage & Soft Waves',
    category: 'Hair',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    description: 'Seamless dimensional highlights blended with warm golden blonde and effortless curtain bangs.',
    specialistName: 'Flora Vance',
    tags: ['Balayage', 'Golden Hour'],
    beforeAfterImg: {
      before: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop',
      after: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'
    }
  },
  {
    id: 'g5',
    title: 'Feathered Keratin Brow Lamination',
    category: 'Lash & Brow',
    imageUrl: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=800&auto=format&fit=crop',
    description: 'Full fluffy brow symmetry tinted with custom ash brown tint for soft definition.',
    specialistName: 'Willow Reed',
    tags: ['Brow Sculpting', 'Lamination'],
  },
  {
    id: 'g6',
    title: 'Romance Bridal Crown & Low Chignon',
    category: 'Bridal',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop',
    description: 'Soft undone bridal chignon secured with handmade pearl and eucalyptus hairpin.',
    specialistName: 'Flora Vance',
    tags: ['Bridal Updo', 'Eucalyptus'],
  },
];

export const REVIEWS_DATA = [
  {
    id: 'r1',
    author: 'Elena Rostova',
    service: 'Botanical Balayage & Bloom Facial',
    date: '2 days ago',
    comment: 'Bloom Theory is a sanctuary! The aroma of organic lavender and rose tea when you walk in sets the mood immediately. Flora transformed my dull hair into liquid gold, and Chloe gave my skin a literal glass glow.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'r2',
    author: 'Sophia Chen',
    service: 'Pressed Flower Gel Mani',
    date: '1 week ago',
    comment: 'I get compliments every single day on my nails! Rose placed actual tiny blossoms inside the gel. It looks like a botanical painting on my fingertips.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'r3',
    author: 'Camille Dubois',
    service: 'The Blooming Bride Full Suite',
    date: '3 weeks ago',
    comment: 'Booking my wedding preparation here was the best decision ever. The team handled my mother, my bridesmaids, and me with such serene grace. We felt like royalty.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop',
  },
];

export const FAQS_DATA = [
  {
    question: 'How far in advance should I book my appointment?',
    answer: 'We recommend booking 1-2 weeks in advance for weekend slots or peak hours (4 PM - 7 PM). Bridal packages should ideally be reserved 2-3 months prior.',
  },
  {
    question: 'Are all products used in the salon 100% organic and cruelty-free?',
    answer: 'Yes! We exclusively curate certified organic, ammonia-free, vegan, and cruelty-free botanical formulas infused with rosewater, chamomile, and essential plant oils.',
  },
  {
    question: 'What is your appointment cancellation policy?',
    answer: 'We kindly request at least 24 hours notice for cancellations or rescheduling. Cancellations within 24 hours may incur a 30% fee to compensate our artists.',
  },
  {
    question: 'Is there parking available near Bloom Theory?',
    answer: 'Complimentary 2-hour parking is available directly behind the salon in Magnolia Court, as well as metered street parking along Magnolia Avenue.',
  },
];
