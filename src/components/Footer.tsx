import React from 'react';
import { Store, Phone, MapPin, Clock, Heart, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenCustomerCare: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCustomerCare }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black text-white tracking-tight">
                  BBM Supermart
                </span>
                <p className="text-xs font-semibold text-emerald-400">
                  Your One-Stop Shop in Rantya Jos
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Providing Rantya and Jos South with farm-fresh produce, groceries, ice-cold beverages, frozen chicken, household commodities, and personal care products. Walk in or order online for fast doorstep delivery.
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Quality Assurance & Best Prices in Rantya</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
              Departments & Store
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Groceries & Food Staples
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Fresh Jos Tomatoes & Yams
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Chilled Drinks & Beverages
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('deals')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Weekly Discount Specials
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  About BBM Supermart
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
              Store Contact & Hours
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Near Rantya Junction, Rantya Lowcost, Jos South, Plateau State</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>0803 000 1234 / 0814 000 5678</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Mon–Sat 7am–9pm | Sun 10am–8pm</span>
              </p>
            </div>

            <button
              onClick={onOpenCustomerCare}
              className="mt-3 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Contact Customer Care
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} BBM Supermart. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for <strong className="text-slate-300">BBM Supermart Rantya Jos</strong>
          </p>
        </div>
      </div>
    </footer>
  );
};
