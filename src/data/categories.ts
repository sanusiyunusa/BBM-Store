import { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'groceries',
    name: 'Groceries & Staples',
    description: 'Rice, Beans, Semovita, Cooking Oils, Flours, Spices & Pasta',
    iconName: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    itemCount: 42,
  },
  {
    id: 'drinks',
    name: 'Drinks & Beverages',
    description: 'Juices, Bottled Water, Soft Drinks, Wines, Malt & Energy Drinks',
    iconName: 'Coffee',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
    itemCount: 35,
  },
  {
    id: 'fresh',
    name: 'Fresh Foodstuff & Produce',
    description: 'Farm-fresh Tomatoes, Onions, Yam, Plantains, Fruits & Vegetables',
    iconName: 'Apple',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=600&q=80',
    itemCount: 28,
  },
  {
    id: 'frozen',
    name: 'Frozen & Chilled',
    description: 'Frozen Chicken, Fish, Ice Cream, Butter, Cheese & Dairy',
    iconName: 'Snowflake',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    itemCount: 20,
  },
  {
    id: 'personal',
    name: 'Personal Care & Hygiene',
    description: 'Soaps, Shampoos, Oral Hygiene, Skincare & Body Creams',
    iconName: 'Heart',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    itemCount: 30,
  },
  {
    id: 'household',
    name: 'Household Essentials',
    description: 'Detergents, Cleaning Agents, Tissue, Dish Soap & Kitchen Supplies',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80',
    itemCount: 25,
  },
];
