import React from 'react';
import { CATEGORIES } from '../data/categories';
import { CategoryId } from '../types';
import { ShoppingBag, Coffee, Apple, Snowflake, Heart, Home, ArrowRight } from 'lucide-react';

interface CategoryGridProps {
  onSelectCategory: (id: CategoryId) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      case 'Coffee': return <Coffee className="w-5 h-5" />;
      case 'Apple': return <Apple className="w-5 h-5" />;
      case 'Snowflake': return <Snowflake className="w-5 h-5" />;
      case 'Heart': return <Heart className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      default: return <ShoppingBag className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Explore BBM Supermart
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Shop by Department
          </h2>
        </div>
        <p className="text-sm text-slate-500 mt-2 md:mt-0 max-w-md">
          Select a section to browse our full inventory of fresh foodstuff, drinks, groceries, and household goods.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 text-left flex flex-col h-56 cursor-pointer"
          >
            {/* Background Image */}
            <img
              src={category.image}
              alt={category.name}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-110 transition-all duration-500"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            {/* Content */}
            <div className="relative z-10 p-4 h-full flex flex-col justify-between">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                {getCategoryIcon(category.iconName)}
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded-full inline-block mb-1">
                  {category.itemCount}+ Items
                </span>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-200 transition-colors line-clamp-2">
                  {category.name}
                </h3>
                <div className="flex items-center gap-1 text-[11px] text-emerald-300 font-medium mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Browse</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
