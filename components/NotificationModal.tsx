
import React from 'react';
import { X, BellRing, Info } from 'lucide-react';
import { NotificationPreferences } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  prefs: NotificationPreferences;
  onUpdatePrefs: (prefs: NotificationPreferences) => void;
  isPro: boolean;
}

const NotificationModal: React.FC<Props> = ({ isOpen, onClose, prefs, onUpdatePrefs, isPro }) => {
  if (!isOpen) return null;

  const toggle = (key: keyof NotificationPreferences) => {
    onUpdatePrefs({ ...prefs, [key]: !prefs[key] });
  };

  const SettingToggle = ({ label, description, active, onClick, proOnly = false }: any) => (
    <div 
      onClick={onClick}
      className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer select-none active:scale-[0.98] ${active ? 'bg-electric-blue/10 border-electric-blue/30' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
    >
      <div className="flex-1 pr-4">
        <div className="flex items-center gap-2">
          <span className="font-black text-xs uppercase tracking-tight">{label}</span>
          {proOnly && !isPro && <span className="text-[7px] bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded font-black tracking-widest uppercase">PRO</span>}
        </div>
        <p className="text-[9px] text-gray-500 mt-1 leading-tight">{description}</p>
      </div>
      <div className={`relative w-10 h-5 rounded-full transition-colors flex items-center ${active ? 'bg-electric-blue' : 'bg-white/10'}`}>
        <div className={`absolute w-3 h-3 bg-white rounded-full transition-transform ${active ? 'translate-x-6' : 'translate-x-1'}`} />
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[120] flex items-end md:items-center justify-center p-0 md:p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-[#080808] border-t md:border border-white/10 w-full max-w-md rounded-t-3xl md:rounded-3xl overflow-hidden shadow-2xl relative pb-8 md:pb-0">
        <button onClick={onClose} className="absolute top-5 right-5 text-gray-500 p-1 hover:text-white transition-colors">
          <X size={20} />
        </button>

        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-electric-blue/10 rounded-xl">
              <BellRing className="text-electric-blue" size={20} />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tighter italic">Alert Center</h3>
              <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest opacity-60">Sync Preferences</p>
            </div>
          </div>

          {!isPro && (
            <div className="mb-6 p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/10 flex gap-3 items-center">
              <Info className="text-yellow-500 shrink-0" size={14} />
              <p className="text-[9px] text-yellow-500/80 font-bold uppercase tracking-widest">
                Upgrade for score & live money alerts
              </p>
            </div>
          )}

          <div className="space-y-2">
            <SettingToggle
              label="Game Starts"
              description="Puck drop alerts 15m before games."
              active={prefs.gameStarts}
              onClick={() => toggle('gameStarts')}
            />
            <SettingToggle
              label="Score Updates"
              description="Real-time goal & period signals."
              active={prefs.scoreUpdates}
              onClick={() => isPro && toggle('scoreUpdates')}
              proOnly={true}
            />
            <SettingToggle
              label="Breaking News"
              description="Goalie starts & lineup changes."
              active={prefs.importantNews}
              onClick={() => toggle('importantNews')}
            />
            <SettingToggle
              label="Line Movements"
              description="Sharp money & odds shifts alerts."
              active={prefs.lineMovements}
              onClick={() => isPro && toggle('lineMovements')}
              proOnly={true}
            />
          </div>

          <div className="mt-8">
            <button
              onClick={onClose}
              className="w-full py-4 bg-electric-blue text-white font-black uppercase tracking-widest text-[10px] rounded-xl glow transition-all active:scale-95"
            >
              Confirm Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationModal;