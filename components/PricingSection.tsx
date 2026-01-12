
import React from 'react';
import { Check, X as CloseIcon, LogOut, Zap, Crown } from 'lucide-react';

interface Props {
  onSelectPro: () => void;
  onCancelPro: () => void;
  isPro: boolean;
}

const PricingSection: React.FC<Props> = ({ onSelectPro, onCancelPro, isPro }) => {
  return (
    <div className="py-6 md:py-16 px-4 animate-in fade-in duration-700">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-black mb-3 italic tracking-tight uppercase">
          {isPro ? 'Manage Membership' : 'Puck Pro Membership'}
        </h2>
        <p className="text-[11px] md:text-sm text-gray-500 uppercase font-black tracking-[0.2em]">
          {isPro ? 'Active Pro Status' : 'Unlock High-Confidence Signals'}
        </p>
      </div>

      <div className="flex flex-col md:grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Free Plan */}
        <div className={`card-glass p-6 md:p-8 rounded-2xl border border-white/5 flex flex-col transition-all ${!isPro ? 'ring-1 ring-white/20' : 'opacity-40 grayscale'}`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight">Free Tier</h3>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Standard Access</p>
            </div>
            <Zap size={20} className="text-gray-600" />
          </div>
          <div className="text-3xl font-black mb-6">$0 <span className="text-xs text-gray-500 uppercase tracking-widest opacity-60">Forever</span></div>
          <ul className="space-y-3 mb-8 text-[11px] font-medium text-gray-400 flex-1">
            <li className="flex items-center gap-2"><Check size={14} className="text-green-500" /> Standard Probabilities</li>
            <li className="flex items-center gap-2"><Check size={14} className="text-green-500" /> Basic Team Metrics</li>
            <li className="flex items-center gap-2 opacity-30"><CloseIcon size={14} /> Sharp Money Signals</li>
          </ul>
          <div className="w-full py-3 rounded-xl border border-white/10 font-black text-center text-[10px] text-gray-600 uppercase tracking-widest">
            {!isPro ? 'Current Plan' : 'Standard'}
          </div>
        </div>

        {/* Pro Plan */}
        <div className={`bg-electric-blue p-6 md:p-8 rounded-2xl glow text-white relative overflow-hidden flex flex-col transform hover:scale-[1.01] transition-all`}>
          <div className="absolute top-0 right-0 bg-black/20 px-3 py-1 rounded-bl-lg text-[8px] font-black uppercase tracking-widest">Elite</div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight">Pro Tier</h3>
              <p className="text-[10px] opacity-70 font-bold uppercase tracking-widest mt-1">Expert Advantage</p>
            </div>
            <Crown size={20} className="text-white" fill="currentColor" />
          </div>
          <div className="text-3xl font-black mb-6">$29.99 <span className="text-xs opacity-60 uppercase tracking-widest">/ Monthly</span></div>
          <ul className="space-y-3 mb-8 text-[11px] font-medium opacity-90 flex-1">
            <li className="flex items-center gap-2"><Check size={14} /> Unlimited Predictions</li>
            <li className="flex items-center gap-2"><Check size={14} /> High-Confidence Signals</li>
            <li className="flex items-center gap-2"><Check size={14} /> Advanced Reasoning AI</li>
            <li className="flex items-center gap-2"><Check size={14} /> Instant Goalie Alerts</li>
          </ul>
          
          <div className="space-y-3">
            {!isPro ? (
              <button 
                onClick={onSelectPro}
                className="w-full py-4 bg-black text-white rounded-xl font-black uppercase tracking-widest text-[11px] shadow-2xl hover:bg-black/80 active:scale-95 transition-all"
              >
                Go Pro Today
              </button>
            ) : (
              <button 
                onClick={onCancelPro}
                className="w-full py-3 flex items-center justify-center gap-2 text-[10px] font-black text-white/40 hover:text-white transition-all uppercase tracking-widest"
              >
                <LogOut size={14} /> Cancel Subscription
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingSection;