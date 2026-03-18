export type Category = 'Burgers' | 'Chicken' | 'Sides' | 'Drinks' | 'Desserts' | 'Breakfast';

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  calories: number;
  image: string;
  description: string;
  tags: ('Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Spicy' | 'New')[];
  popular?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Big Mac',
    category: 'Burgers',
    price: 5.99,
    calories: 550,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop',
    description: 'Mouthwatering perfection starts with two 100% pure beef patties and Big Mac sauce sandwiched between a sesame seed bun.',
    tags: ['Popular'],
    popular: true
  },
  {
    id: '2',
    name: 'Quarter Pounder with Cheese',
    category: 'Burgers',
    price: 6.39,
    calories: 520,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2565&auto=format&fit=crop',
    description: 'Each Quarter Pounder with Cheese burger features a ¼ lb. of 100% fresh beef that’s hot, deliciously juicy and cooked when you order.',
    tags: []
  },
  {
    id: '3',
    name: 'Spicy McCrispy',
    category: 'Chicken',
    price: 5.59,
    calories: 530,
    image: 'https://images.unsplash.com/photo-1619250907688-64673d328327?q=80&w=2600&auto=format&fit=crop',
    description: 'Southern style fried chicken fillet on a potato roll, topped with spicy pepper sauce and crinkle cut pickles.',
    tags: ['Spicy']
  },
  {
    id: '4',
    name: '10 Piece Chicken McNuggets',
    category: 'Chicken',
    price: 4.99,
    calories: 410,
    image: 'https://images.unsplash.com/photo-1562967960-f55ca787429c?q=80&w=2540&auto=format&fit=crop',
    description: '10 tender and delicious Chicken McNuggets made with 100% white meat chicken.',
    tags: ['Popular'],
    popular: true
  },
  {
    id: '5',
    name: 'World Famous Fries (Medium)',
    category: 'Sides',
    price: 3.49,
    calories: 320,
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=2525&auto=format&fit=crop',
    description: 'Our World Famous Fries are made with premium potatoes such as the Russet Burbank and the Shepody.',
    tags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Popular'],
    popular: true
  },
  {
    id: '6',
    name: 'Coca-Cola (Medium)',
    category: 'Drinks',
    price: 1.99,
    calories: 220,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2660&auto=format&fit=crop',
    description: 'Coca-Cola is a refreshing drink that pairs perfectly with your meal.',
    tags: ['Vegetarian', 'Vegan', 'Gluten-Free']
  },
  {
    id: '7',
    name: 'Oreo McFlurry',
    category: 'Desserts',
    price: 4.19,
    calories: 510,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=987&auto=format&fit=crop',
    description: 'Creamy vanilla soft serve with crunchy pieces of OREO cookies.',
    tags: ['Vegetarian', 'Popular'],
    popular: true
  },
  {
    id: '8',
    name: 'Hot Fudge Sundae',
    category: 'Desserts',
    price: 3.29,
    calories: 330,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=2456&auto=format&fit=crop',
    description: 'Creamy vanilla soft serve topped with our hot fudge chocolaty topping.',
    tags: ['Vegetarian']
  },
  {
    id: '9',
    name: 'Egg McMuffin',
    category: 'Breakfast',
    price: 4.59,
    calories: 310,
    image: 'https://images.unsplash.com/photo-1550504922-297c64539824?q=80&w=2670&auto=format&fit=crop',
    description: 'Excellent source of protein and oh so delicious. Freshly cracked egg, Canadian bacon, and cheese on a toasted English muffin.',
    tags: []
  },
  {
    id: '10',
    name: 'Hash Browns',
    category: 'Breakfast',
    price: 2.19,
    calories: 140,
    image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?q=80&w=2578&auto=format&fit=crop',
    description: 'Crispy, golden brown hash browns.',
    tags: ['Vegetarian', 'Vegan', 'Gluten-Free']
  }
];
