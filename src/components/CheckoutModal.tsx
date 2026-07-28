import React, { useState } from 'react';
import { CartItem, OrderDetails } from '../types';
import { formatNaira } from '../utils/formatters';
import { X, CheckCircle2, ShoppingBag, Phone, MapPin, CreditCard, Send, Copy, ArrowLeft } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  deliveryZone: string;
  discountAmount: number;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  deliveryZone,
  discountAmount,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'form' | 'receipt'>('form');
  const [orderCode, setOrderCode] = useState('');

  const [form, setForm] = useState<OrderDetails>({
    customerName: '',
    phone: '',
    email: '',
    deliveryOption: deliveryZone === 'pickup' ? 'pickup' : 'delivery',
    address: 'Rantya, Jos South',
    landmark: 'Near Rantya Junction',
    paymentMethod: 'cash_on_delivery',
    notes: '',
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee =
    deliveryZone === 'pickup' ? 0 : deliveryZone === 'rantya' ? 500 : 1200;

  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerName || !form.phone) {
      alert('Please provide your name and phone number so we can process your order.');
      return;
    }

    const newCode = `BBM-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCode(newCode);
    setStep('receipt');
    onClearCart();
  };

  const getWhatsAppMessage = () => {
    return encodeURIComponent(
      `Hello BBM Supermart! I just placed order ${orderCode}.\n` +
      `Name: ${form.customerName}\n` +
      `Phone: ${form.phone}\n` +
      `Total: ${formatNaira(grandTotal)}\n` +
      `Delivery/Pickup: ${form.deliveryOption === 'pickup' ? 'Store Pickup at Rantya' : 'Delivery to ' + form.address}`
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 my-8">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-amber-300 font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black">
                {step === 'form' ? 'Checkout & Order' : 'Order Confirmed!'}
              </h3>
              <p className="text-xs text-emerald-200">BBM Supermart Rantya Jos</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmitOrder} className="p-6 space-y-4">
            
            {/* Order Items Brief */}
            <div className="p-3 bg-emerald-50/80 rounded-2xl border border-emerald-100 text-xs text-emerald-950 flex justify-between items-center">
              <div>
                <span className="font-bold">{cartItems.length} Product Line(s)</span>
                <p className="text-[11px] text-emerald-700">Subtotal: {formatNaira(subtotal)}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-black text-emerald-950">{formatNaira(grandTotal)}</span>
                <p className="text-[10px] text-emerald-700">Incl. delivery & promo</p>
              </div>
            </div>

            {/* Customer Information */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                1. Customer Contact
              </h4>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Yunusa Sanusi"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0803 000 1234"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@gmail.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Details */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                2. Fulfillment & Address
              </h4>

              <div className="flex gap-3">
                <label className={`flex-1 p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-2 ${
                  form.deliveryOption === 'delivery'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}>
                  <input
                    type="radio"
                    name="deliveryOpt"
                    checked={form.deliveryOption === 'delivery'}
                    onChange={() => setForm({ ...form, deliveryOption: 'delivery' })}
                    className="hidden"
                  />
                  <span>Home Delivery in Jos</span>
                </label>

                <label className={`flex-1 p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-2 ${
                  form.deliveryOption === 'pickup'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}>
                  <input
                    type="radio"
                    name="deliveryOpt"
                    checked={form.deliveryOption === 'pickup'}
                    onChange={() => setForm({ ...form, deliveryOption: 'pickup' })}
                    className="hidden"
                  />
                  <span>Store Pickup (Rantya)</span>
                </label>
              </div>

              {form.deliveryOption === 'delivery' && (
                <div className="space-y-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Street Address in Rantya / Jos
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. House 14, Rantya Lowcost Road, Jos"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Nearest Landmark
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Near Rantya Police Station / Junction"
                      value={form.landmark}
                      onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                3. Payment Method
              </h4>

              <select
                value={form.paymentMethod}
                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value as any })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
              >
                <option value="cash_on_delivery">Cash on Delivery / Pickup</option>
                <option value="pos_on_delivery">POS Card Payment on Delivery</option>
                <option value="transfer">Bank Transfer (Instant Confirmation)</option>
              </select>
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-slate-100">
              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-lg shadow-emerald-600/20 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>CONFIRM ORDER ({formatNaira(grandTotal)})</span>
              </button>
            </div>

          </form>
        ) : (
          /* Receipt Screen */
          <div className="p-6 text-center space-y-5">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Order Received
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-1">
                Thank You, {form.customerName}!
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Your order has been recorded at BBM Supermart Rantya, Jos.
              </p>
            </div>

            {/* Order Summary Box */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="font-bold text-slate-500">Order Reference</span>
                <span className="font-mono font-black text-emerald-800">{orderCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total Payable</span>
                <span className="font-black text-slate-900">{formatNaira(grandTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Phone</span>
                <span className="font-semibold text-slate-800">{form.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Fulfillment</span>
                <span className="font-semibold text-slate-800">
                  {form.deliveryOption === 'pickup' ? 'Store Pickup (Rantya)' : 'Home Delivery'}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <a
                href={`https://wa.me/2348030001234?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Order via WhatsApp to BBM Mart</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Done / Back to Store
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
