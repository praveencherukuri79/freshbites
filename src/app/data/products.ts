export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  flavors: string[];
  isLaunched: boolean;
  image: string;
  ingredients: string[];
  benefits: string[];
  weight: string;
}

export const products: Product[] = [
  {
    id: 'royal-saunf-mix',
    name: 'Royal Saunf Mix',
    description: 'Premium fennel blend with a royal touch of sweetness and aroma',
    longDescription: 'Our signature Royal Saunf Mix is a premium blend of carefully selected fennel seeds, sugar-coated for a perfect balance of sweetness and natural fennel aroma. Each seed is handpicked to ensure the highest quality and freshness. This traditional favorite has been perfected over generations, making it the ideal choice for a refreshing post-meal experience.',
    flavors: ['Sweet', 'Aromatic', 'Digestive'],
    isLaunched: true,
    image: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ingredients: ['Premium fennel seeds', 'Natural sugar coating', 'Rose essence', 'Cardamom powder'],
    benefits: ['Aids digestion', 'Freshens breath', 'Natural mouth freshener', 'Rich in antioxidants'],
    weight: '200g'
  },
  {
    id: 'minty-mukhwas',
    name: 'Minty Mukhwas',
    description: 'Refreshing mint blend for instant freshness and cool breath',
    longDescription: 'Experience an instant burst of coolness with our Minty Mukhwas. This specially crafted blend combines premium fennel seeds with natural mint extracts to deliver a refreshing experience that lasts. Perfect for those who prefer a cooling sensation and lasting freshness throughout the day.',
    flavors: ['Mint', 'Fresh', 'Cooling'],
    isLaunched: true,
    image: 'https://images.unsplash.com/photo-1701189975842-591ebd1e26a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ingredients: ['Fennel seeds', 'Natural mint oil', 'Sugar crystals', 'Menthol'],
    benefits: ['Instant cooling effect', 'Long-lasting freshness', 'Soothes digestion', 'Refreshes palate'],
    weight: '150g'
  },
  {
    id: 'sweet-pan-fresh',
    name: 'Sweet Pan Fresh',
    description: 'Traditional pan flavor with a sweet and refreshing twist',
    longDescription: 'Indulge in the classic taste of traditional pan without the hassle. Our Sweet Pan Fresh combines the authentic flavors of betel leaf essence, sweet rose, and aromatic spices in a convenient, hygienic format. A perfect blend that captures the essence of traditional Indian pan culture.',
    flavors: ['Sweet', 'Pan', 'Traditional'],
    isLaunched: true,
    image: 'https://images.unsplash.com/photo-1597612949739-30735becd27b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ingredients: ['Betel nut', 'Rose petals', 'Sweet fennel', 'Cardamom', 'Sugar coating'],
    benefits: ['Traditional pan taste', 'Sweet and aromatic', 'Digestive properties', 'Mouth freshening'],
    weight: '180g'
  },
  {
    id: 'elaichi-delight',
    name: 'Elaichi Delight',
    description: 'Cardamom infused mix for a delightful aromatic experience',
    longDescription: 'Coming soon: A luxurious blend featuring premium green cardamom, the queen of spices. This aromatic delight will combine whole cardamom pods with complementary spices to create an unforgettable sensory experience. Perfect for those who appreciate the finest flavors.',
    flavors: ['Cardamom', 'Aromatic', 'Premium'],
    isLaunched: false,
    image: 'https://images.unsplash.com/photo-1596831695567-91772a11a7a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ingredients: ['Green cardamom', 'Fennel seeds', 'Sugar pearls', 'Cinnamon'],
    benefits: ['Aromatic excellence', 'Digestive aid', 'Premium quality', 'Rich flavor'],
    weight: '150g'
  },
  {
    id: 'rose-gulkand-mix',
    name: 'Rose Gulkand Mix',
    description: 'Rose petal preserve blend with a sweet and fragrant taste',
    longDescription: 'Coming soon: An exquisite blend featuring traditional gulkand (rose petal preserve) combined with premium seeds and natural ingredients. This fragrant mix will offer a unique combination of sweetness and floral notes, perfect for a sophisticated palate.',
    flavors: ['Rose', 'Sweet', 'Floral'],
    isLaunched: false,
    image: 'https://images.unsplash.com/photo-1649433174107-16d7e86177fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ingredients: ['Rose gulkand', 'Fennel seeds', 'Coconut flakes', 'Sugar crystals'],
    benefits: ['Cooling properties', 'Sweet fragrance', 'Natural rose extract', 'Refreshing'],
    weight: '200g'
  },
  {
    id: 'jeera-digestive-mix',
    name: 'Jeera Digestive Mix',
    description: 'Cumin-based digestive blend for post-meal wellness',
    longDescription: 'Coming soon: A wellness-focused blend featuring roasted cumin seeds known for their digestive properties. This mix will combine traditional Ayurvedic wisdom with modern taste preferences to create the perfect post-meal companion.',
    flavors: ['Cumin', 'Digestive', 'Wellness'],
    isLaunched: false,
    image: 'https://images.unsplash.com/photo-1742175310487-527f6961ca32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ingredients: ['Roasted cumin', 'Black salt', 'Coriander seeds', 'Fennel'],
    benefits: ['Aids digestion', 'Reduces bloating', 'Natural detox', 'Appetite stimulant'],
    weight: '150g'
  },
  {
    id: 'classic-fennel-crunch',
    name: 'Classic Fennel Crunch',
    description: 'Pure fennel seeds with a satisfying crunch and natural sweetness',
    longDescription: 'Coming soon: Pure, simple, and perfect. This classic blend will feature premium fennel seeds with a light, crunchy coating. For purists who appreciate the natural sweetness and digestive benefits of fennel in its finest form.',
    flavors: ['Fennel', 'Crunchy', 'Natural'],
    isLaunched: false,
    image: 'https://images.unsplash.com/photo-1589431262595-8d18cec6f69c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ingredients: ['Premium fennel seeds', 'Light sugar coating', 'Natural flavoring'],
    benefits: ['Pure fennel taste', 'Crunchy texture', 'Digestive benefits', 'Natural sweetness'],
    weight: '200g'
  },
  {
    id: 'premium-dry-fruit-mukhwas',
    name: 'Premium Dry Fruit Mukhwas',
    description: 'Luxurious blend of nuts and dried fruits for a premium experience',
    longDescription: 'Coming soon: Our most premium offering yet. This luxurious blend will combine carefully selected nuts, dried fruits, and aromatic seeds to create an indulgent mouth freshener that doubles as a healthy snack. Perfect for special occasions.',
    flavors: ['Nuts', 'Premium', 'Luxury'],
    isLaunched: false,
    image: 'https://images.unsplash.com/photo-1668364227353-395c06544233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ingredients: ['Almonds', 'Cashews', 'Pistachios', 'Dried figs', 'Fennel seeds', 'Rose petals'],
    benefits: ['Rich in nutrients', 'Premium quality', 'Luxury experience', 'Healthy snacking'],
    weight: '250g'
  }
];
