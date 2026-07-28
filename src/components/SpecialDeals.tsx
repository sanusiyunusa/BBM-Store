import React from 'react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { formatNaira } from '../utils/formatters';
import { Tag, ShoppingCart, Sparkles, ArrowRight } from 'lucide-react';

interface SpecialDealsProps {
  onAddToCart: (product: Product) => void;
  onOpenCatalog: () => void;
}

export const SpecialDeals: React.FC<SpecialDealsProps> = ({ onAddToCart, onOpenCatalog }) => {
  const dealProducts = PRODUCTS.filter((p) => p.originalPrice);

  return (
    <section className="py-12 bg-amber-50/60 border-y border-amber-100/80 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Weekly Discount Specials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Save Big at BBM Supermart
            </h2>
          </div>

          <button
            onClick={onOpenCatalog}
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1 mt-2 md:mt-0 cursor-pointer"
          >
            <span>View All Stock</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Deals Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dealProducts.map((product) => {
            const savings = (product.originalPrice || 0) - product.price;

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-xs hover:shadow-lg transition-all flex gap-4 items-center"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-xl object-cover bg-slate-100 flex-shrink-0"
                />

                <div className="flex-1">
                  <span className="text-[10px] font-black text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md uppercase">
                    Save {formatNaira(savings)}
                  </span>

                  <h3 className="font-bold text-slate-900 text-sm mt-1 line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-[11px] text-slate-500">{product.unit}</p>

                  <div className="mt-2 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-black text-emerald-950">
                        {formatNaira(product.price)}
                      </span>
                      <span className="text-xs text-slate-400 line-through ml-1.5">
                        {formatNaira(product.originalPrice || 0)}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCart(product)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Claim</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
