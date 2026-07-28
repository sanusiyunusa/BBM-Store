import React from 'react';
import { Store, ShieldCheck, Truck, Heart, Apple, Coffee, ShoppingBag, MapPin, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl p-8 sm:p-12 border border-emerald-500/20 relative">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            About BBM Supermart
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mt-2 leading-tight">
            Your One-Stop Mart in Rantya, Jos
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Established to serve families and businesses in <strong className="text-white">Rantya, Jos South, Plateau State</strong>, BBM Supermart provides a comprehensive inventory of daily commodities, farm-fresh produce, groceries, ice-cold beverages, frozen chicken, and personal care essentials under one roof.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <Apple className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-white">Farm Fresh Produce</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We source fresh plum tomatoes, red onions, Benue yams, and plantains directly from local Plateau farms every morning.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-400 text-slate-950 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-white">Groceries & Staples</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              From 50kg bags of Mama Gold Rice to Oloyin honey beans, Semovita, vegetable oils, and seasonings at wholesale prices.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-400 text-slate-950 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-white">Local Doorstep Delivery</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Enjoy prompt doorstep delivery across Rantya, Rayfield, Terminus, and Jos South with real-time phone tracking.
            </p>
          </div>
        </div>

        {/* Community Commitment */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-300" />
            <span>Near Rantya Junction, Rantya, Jos South, Plateau State</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-300" />
            <span>Serving thousands of happy families in Jos</span>
          </div>
        </div>

      </div>
    </section>
  );
};
