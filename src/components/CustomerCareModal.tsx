import React, { useState } from 'react';
import { CustomerInquiry } from '../types';
import { X, Phone, MessageSquare, Sparkles, Send, CheckCircle2, Clock, MapPin, Bot, User } from 'lucide-react';

interface CustomerCareModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'hotline' | 'greet' | 'inquiry' | 'assistant';
}

export const CustomerCareModal: React.FC<CustomerCareModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'hotline',
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'hotline' | 'greet' | 'inquiry' | 'assistant'>(initialTab);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Inquiry form
  const [inquiry, setInquiry] = useState<CustomerInquiry>({
    name: 'Yunusa Sanusi',
    emailPhone: '0803 000 1234',
    subject: 'Store Inquiry / Product Availability',
    message: 'Hello BBM Supermart! I am inquiring about bulk availability of Jos tomatoes and Benue yams.',
  });

  // Smart Assistant state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    {
      sender: 'bot',
      text: 'Good day! I am the BBM Supermart Customer Assistant. How can I assist you with prices, stock, or deliveries in Rantya Jos today?',
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      onClose();
    }, 2000);
  };

  const handleAssistantSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    // Instant smart response tailored to BBM Supermart
    setTimeout(() => {
      let reply = "Thank you for reaching out to BBM Supermart! Our store in Rantya Jos carries a full stock of fresh foodstuff, cold drinks, rice, yams, and detergents. You can place an order directly from our catalog or call our hotline at 0803 000 1234!";
      const lower = userText.toLowerCase();

      if (lower.includes('rice') || lower.includes('beans') || lower.includes('yam')) {
        reply = "We have fresh Mama Gold 50kg Rice (₦68,500), Oloyin Honey Beans, and Benue Yam Tubers in stock today! Add them to your cart for same-day delivery in Jos.";
      } else if (lower.includes('tomato') || lower.includes('fresh') || lower.includes('vegetable')) {
        reply = "Our fresh Jos plum tomatoes arrive directly from local farms every morning at ₦3,500 per basket! We also have onions, plantains, and fresh peppers.";
      } else if (lower.includes('drink') || lower.includes('juice') || lower.includes('malt')) {
        reply = "We have ice-cold Chivita juices, Maltina cans (₦6,500 per pack), Eva water, and soft drinks available chilled right now at BBM Supermart.";
      } else if (lower.includes('location') || lower.includes('where') || lower.includes('rantya')) {
        reply = "BBM Supermart is located at Near Rantya Junction, Rantya, Jos South, Plateau State. Open Mon–Sat 7am–9pm and Sun 10am–8pm!";
      }

      setChatMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 my-8">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-amber-300 font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black">BBM Customer Care</h3>
              <p className="text-xs text-emerald-200">Rantya Jos Store Hotline & Portal</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-600">
          <button
            onClick={() => setActiveTab('hotline')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'hotline'
                ? 'border-emerald-600 text-emerald-950 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Hotline & Hours
          </button>
          <button
            onClick={() => setActiveTab('greet')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'greet'
                ? 'border-emerald-600 text-emerald-950 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Greeting
          </button>
          <button
            onClick={() => setActiveTab('assistant')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'assistant'
                ? 'border-emerald-600 text-emerald-950 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Mart AI
          </button>
          <button
            onClick={() => setActiveTab('inquiry')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'inquiry'
                ? 'border-emerald-600 text-emerald-950 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Send Message
          </button>
        </div>

        {/* Content Views */}
        <div className="p-6">
          {/* TAB: HOTLINE */}
          {activeTab === 'hotline' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                  <Phone className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                    Instant Call Hotline
                  </span>
                  <a
                    href="tel:08030001234"
                    className="block text-xl font-black text-slate-900 hover:text-emerald-700 transition-colors mt-0.5"
                  >
                    0803 000 1234
                  </a>
                  <p className="text-xs text-slate-500">Call for instant orders & stock status</p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>BBM Supermart Operating Hours</span>
                </div>
                <ul className="space-y-1 text-slate-600 pl-6 list-disc">
                  <li>Monday – Saturday: 7:00 AM – 9:00 PM</li>
                  <li>Sunday: 10:00 AM – 8:00 PM</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1 text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>Physical Address in Jos</span>
                </div>
                <p className="text-slate-600">
                  Near Rantya Junction, Rantya Lowcost Road, Jos South, Plateau State, Nigeria.
                </p>
              </div>
            </div>
          )}

          {/* TAB: GREET USER */}
          {activeTab === 'greet' && (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                  Customer Care Greeting
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  Good Morning, Yunusa!
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed max-w-sm mx-auto">
                  Welcome to <strong className="font-bold text-emerald-800">BBM Supermart</strong> in Rantya, Jos! We are delighted to serve you today with fresh groceries, cold beverages, farm foodstuffs, and household commodities.
                </p>
              </div>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-xs text-emerald-950 font-medium text-left">
                <p className="font-bold mb-1">⚡ Quick Store Highlights for Today:</p>
                <ul className="list-disc pl-4 space-y-1 text-emerald-900">
                  <li>Fresh Jos Plum Tomatoes direct from local farms</li>
                  <li>Parboiled Rice 50kg and Benue Yam Tubers ready</li>
                  <li>Same-day delivery anywhere in Rantya & Jos South</li>
                </ul>
              </div>

              <button
                onClick={() => setActiveTab('assistant')}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Chat with Smart Mart Assistant
              </button>
            </div>
          )}

          {/* TAB: MART AI ASSISTANT */}
          {activeTab === 'assistant' && (
            <div className="flex flex-col h-80">
              <div className="flex-1 overflow-y-auto space-y-3 p-2 bg-slate-50 rounded-2xl border border-slate-200">
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex gap-2 text-xs ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'bot' && (
                      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] flex-shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    <div
                      className={`p-3 rounded-2xl max-w-[80%] ${
                        msg.sender === 'user'
                          ? 'bg-emerald-700 text-white rounded-br-none'
                          : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAssistantSend} className="mt-3 flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about prices, stock, rice, yams..."
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* TAB: INQUIRY FORM */}
          {activeTab === 'inquiry' && (
            <div>
              {formSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-slate-900">Message Sent!</h4>
                  <p className="text-xs text-slate-500">
                    BBM Supermart customer care team will reply via phone/email shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendInquiry} className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiry.name}
                      onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Phone Number / Email
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiry.emailPhone}
                      onChange={(e) => setInquiry({ ...inquiry, emailPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiry.subject}
                      onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={inquiry.message}
                      onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
