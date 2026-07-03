

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  tags?: string[]
  servings?: number
  expiresAt?: string
}

export const mockMenuItems: MenuItem[] = [
  {
    id: 'm1',
    name: 'Truffle Mushroom Risotto',
    description: 'Creamy Arborio rice with wild mushrooms, finished with white truffle oil and parmesan crisps.',
    price: 24.50,
    category: 'Mains',
    imageUrl: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=600&auto=format&fit=crop',
    tags: ['Vegetarian', 'Popular']
  },
  {
    id: 'm2',
    name: 'Wagyu Beef Burger',
    description: 'Premium Wagyu beef patty with caramelized onions, aged cheddar, and house special sauce.',
    price: 28.00,
    category: 'Mains',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
    tags: ['Meat']
  },
  {
    id: 'm3',
    name: 'Pan-Seared Scallops',
    description: 'Jumbo scallops seared to perfection served with a citrus-fennel salad and saffron beurre blanc.',
    price: 32.00,
    category: 'Starters',
    imageUrl: 'https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=600&auto=format&fit=crop',
    tags: ['Seafood']
  },
  {
    id: 'm4',
    name: 'Avocado Tartare',
    description: 'Fresh avocado mixed with capers, lime, and cilantro, served with crisp plantain chips.',
    price: 16.00,
    category: 'Starters',
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop',
    tags: ['Vegan']
  },
  {
    id: 'm5',
    name: 'Lobster Ravioli',
    description: 'Fresh pasta stuffed with Maine lobster in a rich tomato cream sauce.',
    price: 34.00,
    category: 'Mains',
    imageUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm6',
    name: 'Grilled Ribeye Steak',
    description: '14oz grass-fed ribeye, char-grilled, served with garlic herb butter and roasted fingerling potatoes.',
    price: 45.00,
    category: 'Mains',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm7',
    name: 'Burrata Toast',
    description: 'Creamy burrata on sourdough toast with heirloom tomatoes, basil, and a balsamic reduction.',
    price: 18.00,
    category: 'Starters',
    imageUrl: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=600&auto=format&fit=crop',
    tags: ['Vegetarian']
  },
  {
    id: 'm8',
    name: 'Miso Glazed Black Cod',
    description: 'Alaskan black cod marinated in sweet white miso, served with sautéed bok choy.',
    price: 38.00,
    category: 'Mains',
    imageUrl: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=600&auto=format&fit=crop',
    tags: ['Seafood']
  },
  {
    id: 'm9',
    name: 'Artisan Chocolate Tart',
    description: 'Decadent dark chocolate ganache in a crisp pastry shell, topped with gold leaf and sea salt.',
    price: 14.00,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1511381939415-e440c0f23018?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm10',
    name: 'Classic Tiramisu',
    description: 'Layers of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa.',
    price: 12.00,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1571115177098-24ecee1bd1b8?q=80&w=600&auto=format&fit=crop',
  }
];
