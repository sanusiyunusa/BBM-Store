import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Clock, Sparkles, PhoneCall } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onOpenCustomerCare: () => void;
  onTriggerGreet: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onOpenCustomerCare, onTriggerGreet }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      {/* Abstract Background Accents */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Your One-Stop Shop in Rantya Jos</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Build a Better <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-200 to-teal-100">
                Shopping Experience
              </span>
            </h1>

            <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
              Welcome to <span className="font-semibold text-white">BBM Supermart</span>! Premium groceries, farm-fresh tomatoes, Benue yams, chilled beverages, frozen chicken, household commodities, and personal care products right here in Rantya, Jos.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onShopNow}
                className="px-7 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold rounded-xl shadow-lg shadow-amber-400/20 hover:shadow-amber-400/30 transition-all flex items-center gap-2 text-base cursor-pointer transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5 text-slate-950" />
                <span>SHOP NOW</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCustomerCare}
                className="px-6 py-3.5 bg-emerald-700/80 hover:bg-emerald-600/80 text-white font-bold rounded-xl border border-emerald-500/40 backdrop-blur-md transition-all flex items-center gap-2 text-base cursor-pointer"
              >
                <PhoneCall className="w-5 h-5 text-emerald-300" />
                <span>Customer Care</span>
              </button>

              <button
                onClick={onTriggerGreet}
                className="px-4 py-3 bg-white/10 hover:bg-white/20 text-emerald-100 font-semibold rounded-xl text-sm transition-colors backdrop-blur-md flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Greet User</span>
              </button>
            </div>

            {/* Value Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-700/50 text-slate-200 text-xs sm:text-sm font-medium">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <span>Fast Delivery in Rantya / Jos</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                <span>100% Quality Guaranteed</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-teal-300 flex-shrink-0" />
                <span>Open 7 Days a Week</span>
              </div>
            </div>
          </div>

          {/* Right Image Feature Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-emerald-500/20 bg-emerald-800/40 backdrop-blur-md p-3 group">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80"
                alt="BBM Supermart Shopping Showcase"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-3 rounded-xl bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-5">
                <span className="text-amber-300 font-bold text-xs uppercase tracking-wider">
                  Rantya's Premier Supermart
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  Fresh Produce & Daily Commodities
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Walk in today or order online for instant doorstep delivery.
                </p>
              </div>
            </div>

            {/* Floating Offer Badge */}
            <div className="absolute -bottom-4 -left-4 bg-white text-slate-900 rounded-xl p-3.5 shadow-xl border border-emerald-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-black">
                ₦
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold">Weekly Special</p>
                <p className="text-sm font-extrabold text-emerald-950">Up to 15% Off Groceries</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
