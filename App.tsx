
import React, { useState, useEffect } from 'react';
import { getNHLPrediction, getUpcomingGames } from './services/geminiService';
import { NHLPrediction, FavoriteMatchup, UpcomingMatchup, NotificationPreferences } from './types';
import PredictionDashboard from './components/PredictionDashboard';
import PricingSection from './components/PricingSection';
import PaymentModal from './components/PaymentModal';
import CancelModal from './components/CancelModal';
import AdminPanel from './components/AdminPanel';
import NotificationModal from './components/NotificationModal';
import { Crown, Zap, Search, ChevronLeft, ShieldAlert, Star, History, Trash2, Calendar, Activity, CheckCircle2, Lock, Bell } from 'lucide-react';

function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<NHLPrediction | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'main' | 'pricing' | 'admin'>('main');
  
  // Subscription State
  const [isPro, setIsPro] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  
  // Notification State
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPreferences>(() => {
    const saved = localStorage.getItem('puckpredict_notifs');
    return saved ? JSON.parse(saved) : {
      gameStarts: true,
      scoreUpdates: false,
      importantNews: true,
      lineMovements: false
    };
  });

  // Free Tier Usage State
  const [freePredictionsUsed, setFreePredictionsUsed] = useState<number>(() => {
    const saved = localStorage.getItem('puckpredict_usage');
    return saved ? parseInt(saved, 10) : 0;
  });

  // Favorites & Feed State
  const [favorites, setFavorites] = useState<FavoriteMatchup[]>(() => {
    const saved = localStorage.getItem('puckpredict_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [upcomingGames, setUpcomingGames] = useState<UpcomingMatchup[]>([]);
  const [feedLoading, setFeedLoading] = useState(false);

  // Derived state to check if the currently selected prediction is in favorites.
  const isFavorited = prediction ? favorites.some(f => f.id === `${prediction.homeTeam}-${prediction.awayTeam}`) : false;

  // Toggle favorite status for the current matchup.
  const toggleFavoriteMatchup = () => {
    if (!prediction) return;
    const matchupId = `${prediction.homeTeam}-${prediction.awayTeam}`;
    setFavorites(prev => {
      const exists = prev.some(f => f.id === matchupId);
      if (exists) {
        return prev.filter(f => f.id !== matchupId);
      }
      return [...prev, {
        id: matchupId,
        homeTeam: prediction.homeTeam,
        awayTeam: prediction.awayTeam,
        timestamp: Date.now()
      }];
    });
  };

  useEffect(() => {
    localStorage.setItem('puckpredict_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('puckpredict_usage', freePredictionsUsed.toString());
  }, [freePredictionsUsed]);

  useEffect(() => {
    localStorage.setItem('puckpredict_notifs', JSON.stringify(notificationPrefs));
  }, [notificationPrefs]);

  useEffect(() => {
    const loadFeed = async () => {
      setFeedLoading(true);
      const games = await getUpcomingGames();
      setUpcomingGames(games);
      setFeedLoading(false);
    };
    loadFeed();
  }, []);

  const handlePredict = async (e?: React.FormEvent, overrideQuery?: string) => {
    e?.preventDefault();
    const finalQuery = overrideQuery || query;
    if (!finalQuery.trim()) return;

    if (!isPro && freePredictionsUsed >= 1) {
      setView('pricing');
      setError("Free prediction used. Go Pro for full access!");
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setLoading(true);
    setError(null);
    setPrediction(null);
    if (overrideQuery) setQuery(overrideQuery);

    try {
      const result = await getNHLPrediction(finalQuery);
      setPrediction(result);
      if (!isPro) setFreePredictionsUsed(prev => prev + 1);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpgradeSuccess = () => {
    setIsPro(true);
    setIsPaymentModalOpen(false);
    setView('main');
    setError(null);
  };

  const isPaywalled = !isPro && freePredictionsUsed >= 1;

  return (
    <div className="min-h-screen flex flex-col relative select-none md:select-auto">
      {/* Navigation - Ultra Compact on Mobile */}
      <nav className="flex justify-between items-center px-4 md:px-6 py-3 md:py-4 border-b border-white/10 sticky top-0 z-[60] bg-black/90 backdrop-blur-xl">
        <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => { setView('main'); setPrediction(null); }}>
          <img 
            src="https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/05_NHL_Shield.svg/1200px-05_NHL_Shield.svg.png" 
            alt="NHL" 
            className="w-6 md:w-8 h-8 md:h-10 object-contain"
          />
          <span className="text-lg md:text-xl font-black tracking-tighter uppercase italic">
            PuckPredict <span className="text-electric-blue">AI</span>
          </span>
        </div>
        
        <div className="flex gap-2 md:gap-4 items-center">
          <button 
            onClick={() => setIsNotificationModalOpen(true)}
            className="p-2 text-gray-500 hover:text-white transition-all rounded-full active:bg-white/10"
          >
            <Bell size={18} />
          </button>

          <button 
            onClick={() => setView('pricing')}
            className={`text-[10px] md:text-xs font-black uppercase tracking-widest transition-colors ${view === 'pricing' ? 'text-electric-blue' : 'text-gray-400'}`}
          >
            {isPro ? 'Pro' : 'Pricing'}
          </button>
          
          {!isPro && (
            <button 
              onClick={() => setIsPaymentModalOpen(true)}
              className="bg-electric-blue px-4 md:px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest glow"
            >
              Go Pro
            </button>
          )}
          {isPro && (
            <div className="p-1.5 bg-yellow-500/10 rounded-full border border-yellow-500/20 text-yellow-500">
              <Crown size={14} />
            </div>
          )}
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 md:py-10 relative z-10">
        {view === 'admin' ? (
          <AdminPanel onManualPrediction={setPrediction} />
        ) : view === 'pricing' ? (
          <PricingSection 
            onSelectPro={() => setIsPaymentModalOpen(true)} 
            onCancelPro={() => setIsCancelModalOpen(true)}
            isPro={isPro} 
          />
        ) : (
          <div className="space-y-8 md:space-y-12">
            {!prediction && (
              <div className="text-center max-w-4xl mx-auto space-y-8 md:space-y-12">
                <div className="space-y-4 md:space-y-6 relative">
                   <div className="flex flex-wrap items-center justify-center gap-2 relative z-10 px-2">
                    <div className="inline-flex items-center gap-1.5 bg-electric-blue/10 border border-electric-blue/20 text-electric-blue px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                      <Zap size={10} fill="currentColor" /> Live Odds
                    </div>
                    <div className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-400 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                      <CheckCircle2 size={10} /> 98% Accuracy
                    </div>
                    {!isPro && (
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${freePredictionsUsed >= 1 ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-white/10 text-white'}`}>
                        {freePredictionsUsed >= 1 ? <Lock size={10} /> : <Zap size={10} />}
                        {freePredictionsUsed >= 1 ? 'Free Limit' : '1 Free Prediction'}
                      </div>
                    )}
                  </div>
                  <h1 className="text-4xl md:text-8xl font-black tracking-tighter italic uppercase leading-[1] md:leading-[0.9] px-4">
                    Master the <br/><span className="electric-blue">Scoreboard.</span>
                  </h1>
                </div>

                {/* Input Area */}
                <div className="relative max-w-2xl mx-auto px-2">
                  <div className={`relative transition-all duration-300 ${isPaywalled ? 'scale-95' : ''}`}>
                    {isPaywalled && (
                      <div className="absolute inset-0 z-30 bg-black/80 backdrop-blur-md rounded-2xl md:rounded-3xl flex flex-col items-center justify-center p-6 text-center border border-electric-blue/30 shadow-2xl">
                        <Lock className="text-electric-blue mb-2 md:mb-4" size={32} />
                        <h3 className="text-lg md:text-xl font-black uppercase mb-1">Free Tier Finished</h3>
                        <p className="text-[10px] md:text-sm text-gray-400 mb-4 md:mb-6">Upgrade to Pro for unlimited AI-driven betting insights.</p>
                        <button 
                          onClick={() => setView('pricing')}
                          className="bg-electric-blue px-6 md:px-8 py-2 md:py-3 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs"
                        >
                          Unlock Pro
                        </button>
                      </div>
                    )}
                    
                    <form onSubmit={(e) => handlePredict(e)} className={`relative flex flex-col md:flex-row gap-2 ${isPaywalled ? 'opacity-20 blur-[1px]' : ''}`}>
                      <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                          <Search className="text-gray-500" size={18} />
                        </div>
                        <input
                          type="text"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Team name or matchup..."
                          className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl pl-12 pr-6 py-4 md:py-5 text-white focus:outline-none focus:border-electric-blue transition-all"
                          disabled={loading || isPaywalled}
                        />
                      </div>
                      <button 
                        type="submit"
                        disabled={loading || isPaywalled || !query.trim()}
                        className="bg-electric-blue py-4 md:py-0 md:px-10 rounded-2xl md:rounded-3xl font-black uppercase tracking-widest text-xs md:text-sm hover:bg-blue-600 active:scale-95 disabled:opacity-50 transition-all shrink-0"
                      >
                        {loading ? 'ANALYZING...' : 'ANALYZE'}
                      </button>
                    </form>
                  </div>
                </div>

                {/* Mobile Scroll Game Feed */}
                <div className="space-y-4 text-left px-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity size={14} className="text-electric-blue animate-pulse" />
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Live Matchup Feed</h3>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory">
                    {upcomingGames.length > 0 ? (
                      upcomingGames.map((game) => (
                        <div 
                          key={game.id}
                          onClick={() => !isPaywalled && handlePredict(undefined, `${game.awayTeam} vs ${game.homeTeam}`)}
                          className="flex-shrink-0 w-64 card-glass p-4 rounded-2xl snap-center hover:bg-electric-blue/5 transition-all group relative border-white/5"
                        >
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-[9px] font-black text-electric-blue bg-electric-blue/10 px-2 py-0.5 rounded uppercase">{game.status}</span>
                            <span className="text-gray-500 text-[9px] font-bold uppercase">{game.startTime}</span>
                          </div>
                          <div className="flex justify-between items-center px-1">
                            <span className="text-xs font-black uppercase truncate w-24">{game.awayTeam}</span>
                            <span className="text-[9px] text-gray-600 font-bold">@</span>
                            <span className="text-xs font-black uppercase truncate w-24 text-right">{game.homeTeam}</span>
                          </div>
                          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-center gap-2 text-[9px] font-black text-gray-600 group-hover:text-electric-blue uppercase tracking-widest transition-colors">
                            Predict Now <ChevronLeft size={10} className="rotate-180" />
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-600 text-[10px] italic p-4">Syncing live schedule...</div>
                    )}
                  </div>
                </div>

                {/* Popular Queries - Grid for Mobile */}
                <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-2 md:gap-4 pt-4 text-[9px] font-black text-gray-500 uppercase tracking-widest px-2">
                  <button onClick={() => handlePredict(undefined, "Stanley Cup Odds")} className="p-2 border border-white/5 rounded-lg hover:text-white transition-colors">Stanley Cup</button>
                  <button onClick={() => handlePredict(undefined, "McDavid Points")} className="p-2 border border-white/5 rounded-lg hover:text-white transition-colors">McDavid Tracker</button>
                  <button onClick={() => handlePredict(undefined, "Canucks vs Oilers")} className="p-2 border border-white/5 rounded-lg hover:text-white transition-colors">Oilers @ Canucks</button>
                  <button onClick={() => handlePredict(undefined, "Today's Best Bets")} className="p-2 border border-white/5 rounded-lg hover:text-white transition-colors">Best Bets</button>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-in fade-in zoom-in-95">
                <div className="relative">
                   <div className="w-16 h-16 border-4 border-electric-blue/20 rounded-full"></div>
                   <div className="w-16 h-16 border-4 border-electric-blue border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                </div>
                <div className="text-center px-6">
                  <p className="text-electric-blue font-black tracking-[0.3em] uppercase text-[10px]">Processing Simulations...</p>
                  <p className="text-gray-500 text-[9px] mt-2 font-medium">Crunching 10k simulations for 98% accuracy</p>
                </div>
              </div>
            )}

            {prediction && !loading && (
              <div className="space-y-6 animate-in slide-in-from-bottom-6 duration-500">
                <div className="flex items-center justify-between px-2">
                  <button 
                    onClick={() => setPrediction(null)}
                    className="text-gray-500 hover:text-white transition-all flex items-center gap-1 text-[9px] font-black uppercase tracking-widest"
                  >
                    <ChevronLeft size={14} /> Back
                  </button>
                  <div className="flex gap-2">
                    <div className="text-[8px] md:text-[9px] font-black text-green-400 uppercase tracking-widest bg-green-500/5 px-3 py-1.5 rounded-full border border-green-500/10">
                      98% Accuracy Index
                    </div>
                  </div>
                </div>
                <PredictionDashboard 
                  prediction={prediction} 
                  isFavorited={isFavorited} 
                  onToggleFavorite={toggleFavoriteMatchup}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Optimized Mobile Footer */}
      <footer className="py-10 px-6 border-t border-white/5 text-center space-y-4 bg-black/40">
        <div className="flex justify-center items-center gap-6 text-[9px] font-black text-gray-700 uppercase tracking-widest opacity-60">
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-4 grayscale" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 grayscale" />
        </div>
        <p className="text-[8px] text-gray-600 uppercase tracking-widest max-w-lg mx-auto leading-relaxed">
          PuckPredict AI is for entertainment only. Sports betting involves high risk. Please gamble responsibly.
        </p>
      </footer>

      <PaymentModal 
        isOpen={isPaymentModalOpen} 
        onClose={() => setIsPaymentModalOpen(false)} 
        onSuccess={handleUpgradeSuccess}
        planName="Pro"
        price="$29.99"
      />

      <NotificationModal
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
        prefs={notificationPrefs}
        onUpdatePrefs={setNotificationPrefs}
        isPro={isPro}
      />
      
      <CancelModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={() => { setIsPro(false); setIsCancelModalOpen(false); }}
      />
    </div>
  );
}

export default App;
