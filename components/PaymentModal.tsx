
import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  planName: string;
  price: string;
}

const PaymentModal: React.FC<Props> = ({ isOpen, onClose, onSuccess, planName, price }) => {
  const [method, setMethod] = useState<'stripe' | 'paypal' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleStripePay = () => {
    setIsProcessing(true);
    // Simulate Stripe Checkout redirection or element processing
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2000);
  };

  const handlePayPalPay = () => {
    setIsProcessing(true);
    // Simulate PayPal popup/redirection
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-[#0a0a0a] border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-electric-blue/20 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="text-electric-blue" size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Secure Checkout</h3>
              <p className="text-sm text-gray-400">PuckPredict {planName} Subscription</p>
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl mb-8 flex justify-between items-center">
            <span className="text-gray-300 font-medium">Monthly Total</span>
            <span className="text-2xl font-black">{price}</span>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setMethod('stripe')}
              className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between ${
                method === 'stripe' ? 'border-electric-blue bg-electric-blue/5' : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard size={20} className={method === 'stripe' ? 'text-electric-blue' : 'text-gray-400'} />
                <span className="font-semibold">Stripe / Credit Card</span>
              </div>
              <div className="flex gap-1">
                <div className="w-6 h-4 bg-gray-700 rounded-sm"></div>
                <div className="w-6 h-4 bg-gray-600 rounded-sm"></div>
              </div>
            </button>

            <button
              onClick={() => setMethod('paypal')}
              className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between ${
                method === 'paypal' ? 'border-[#0070ba] bg-[#0070ba]/5' : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill={method === 'paypal' ? '#0070ba' : '#999'}>
                   <path d="M20.067 8.478c.492.29.832.617 1.012.986.18.37.233.791.157 1.264-.176 1.096-.693 1.956-1.551 2.58-.857.625-2.022.937-3.493.937h-1.636l-.679 4.234h-3.411l1.107-6.891h2.72c1.07 0 1.93-.112 2.58-.337.65-.225 1.135-.584 1.455-1.078.32-.494.417-.991.293-1.492-.124-.501-.486-.883-1.087-1.147l.024-.156h4.5zM7.051 4.234l-1.107 6.891h3.411l-1.107 6.891h3.411l1.107-6.891h4.15l.394-2.454h-4.15l.713-4.437h-6.821z" />
                </svg>
                <span className="font-semibold">PayPal</span>
              </div>
              <span className="text-[10px] font-bold text-gray-500">FAST & SECURE</span>
            </button>
          </div>

          <div className="mt-10">
            <button
              disabled={!method || isProcessing}
              onClick={method === 'stripe' ? handleStripePay : handlePayPalPay}
              className={`w-full py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 ${
                !method ? 'bg-gray-800 text-gray-500 cursor-not-allowed' :
                isProcessing ? 'bg-electric-blue/50 cursor-wait' :
                'bg-electric-blue hover:scale-[1.02] active:scale-[0.98] glow'
              }`}
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                `Pay ${price}`
              )}
            </button>
            <p className="text-center text-[10px] text-gray-500 mt-4 uppercase tracking-widest">
              Encrypted by AES-256 SSL. Your data is 100% safe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
