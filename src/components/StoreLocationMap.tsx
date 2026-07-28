import React from 'react';
import { MapPin, Phone, Clock, Mail, Navigation, Store, CheckCircle2 } from 'lucide-react';

export const StoreLocationMap: React.FC = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
          Visit BBM Supermart
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
          Location & Store Hours
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          We are conveniently located in Rantya, Jos South. Walk in today or request home delivery!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Map Visual Representation */}
        <div className="lg:col-span-7 bg-slate-900 text-white rounded-3xl overflow-hidden shadow-xl border border-slate-800 p-6 sm:p-8 relative min-h-[380px] flex flex-col justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

          {/* Map Pin Highlight */}
          <div className="relative z-10 flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 w-fit">
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black animate-pulse">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">BBM Supermart Rantya</h3>
              <p className="text-xs text-emerald-300">Near Rantya Junction, Jos South</p>
            </div>
          </div>

          {/* Landmarks / Directions */}
          <div className="relative z-10 space-y-3 mt-8">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Landmark & Access Guide
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>2 mins drive from Rantya Lowcost Junction</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Spacious parking for vehicles & tricycles</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
            <span>Plateau State, Nigeria</span>
            <a
              href="https://maps.google.com/?q=Rantya+Jos"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Open in Maps</span>
            </a>
          </div>
        </div>

        {/* Right Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">Store Hours</h3>
                <p className="text-xs text-slate-500">Open 7 days every week</p>
              </div>
            </div>

            <div className="space-y-2 text-xs divide-y divide-slate-100">
              <div className="flex justify-between pt-2">
                <span className="text-slate-600 font-medium">Monday – Saturday</span>
                <span className="font-bold text-slate-900">7:00 AM – 9:00 PM</span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-slate-600 font-medium">Sunday</span>
                <span className="font-bold text-slate-900">10:00 AM – 8:00 PM</span>
              </div>
              <div className="flex justify-between pt-2 text-emerald-700 font-bold">
                <span>Public Holidays</span>
                <span>Open as usual</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">Direct Phone Contacts</h3>
                <p className="text-xs text-slate-500">Customer Service & Dispatch</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <a
                href="tel:08030001234"
                className="block p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-900 font-bold border border-slate-200 transition-colors"
              >
                📞 Customer Care: 0803 000 1234
              </a>
              <a
                href="tel:08140005678"
                className="block p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-900 font-bold border border-slate-200 transition-colors"
              >
                🚚 Delivery Dispatch: 0814 000 5678
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
