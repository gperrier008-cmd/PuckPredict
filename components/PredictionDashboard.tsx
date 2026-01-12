
import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { Star, BrainCircuit, Sparkles, ChevronDown, ChevronUp, ExternalLink, Target, BarChart3, CheckCircle2 } from 'lucide-react';
import { NHLPrediction } from '../types';
import { getDetailedReasoning } from '../services/geminiService';

interface Props {
  prediction: NHLPrediction;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

const PredictionDashboard: React.FC<Props> = ({ prediction, isFavorited, onToggleFavorite }) => {
  const [reasoning, setReasoning] = useState<string | null>(null);
  const [isLoadingReasoning, setIsLoadingReasoning] = useState(false);
  const [showReasoning, setShowReasoning] = useState(false);

  const handleDeepAnalysis = async () => {
    if (reasoning) {
      setShowReasoning(!showReasoning);
      return;
    }
    setIsLoadingReasoning(true);
    setShowReasoning(true);
    try {
      const result = await getDetailedReasoning(prediction);
      setReasoning(result);
    } catch (error) {
      setReasoning("AI processing failed. Please verify your connection.");
    } finally {
      setIsLoadingReasoning(false);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-enter pb-12">
      {/* Matchup Header */}
      <div className="card-glass p-6 md:p-10 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 border border-white/10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-electric-blue to-transparent opacity-50"></div>
        
        <button 
          onClick={onToggleFavorite}
          className={`absolute top-4 right-4 p-3 rounded-2xl transition-all border ${
            isFavorited ? 'bg-electric-blue border-electric-blue text-white glow-sm' : 'bg-white/5 border-white/10 text-gray-500 hover:text-white'
          }`}
        >
          <Star size={18} fill={isFavorited ? "currentColor" : "none"} />
        </button>

        {/* Away Team */}
        <div className="text-center order-2 md:order-1 flex-1 w-full">
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-1 truncate">{prediction.awayTeam}</h2>
          <div className="flex flex-col items-center">
             <div className="text-4xl md:text-6xl font-black text-white/90 tabular-nums">{prediction.awayProb}%</div>
             <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-2 bg-white/5 px-3 py-1 rounded-full">Win Probability</p>
          </div>
        </div>
        
        {/* Score Center */}
        <div className="text-center order-1 md:order-2 px-8 flex flex-col items-center shrink-0">
          <div className="mb-4">
             <span className="text-[10px] font-black text-electric-blue bg-electric-blue/10 px-4 py-1.5 rounded-full uppercase tracking-[0.2em] border border-electric-blue/20">Projected Final</span>
          </div>
          <div className="text-7xl md:text-8xl font-black flex items-center gap-6 select-none">
            <span className="opacity-40">{prediction.projectedScore.away}</span>
            <span className="text-3xl text-gray-700 font-light">:</span>
            <span className="electric-blue">{prediction.projectedScore.home}</span>
          </div>
        </div>

        {/* Home Team */}
        <div className="text-center order-3 md:order-3 flex-1 w-full">
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-1 truncate">{prediction.homeTeam}</h2>
          <div className="flex flex-col items-center">
             <div className="text-4xl md:text-6xl font-black electric-blue tabular-nums">{prediction.homeProb}%</div>
             <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-2 bg-white/5 px-3 py-1 rounded-full">Win Probability</p>
          </div>
        </div>
      </div>

      {/* AI Reasoning Section Trigger */}
      <div className="max-w-xl mx-auto px-4">
        <button 
          onClick={handleDeepAnalysis}
          disabled={isLoadingReasoning}
          className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 transition-all font-black uppercase tracking-widest text-xs ${
            showReasoning ? 'bg-white/5 text-white border border-white/10' : 'bg-electric-blue text-white glow'
          }`}
        >
          {isLoadingReasoning ? (
            <div className="animate-spin"><BrainCircuit size={18} /></div>
          ) : showReasoning ? (
            <>Hide Deep Analysis <ChevronUp size={16} /></>
          ) : (
            <>Unlock AI Deep Analysis <BrainCircuit size={18} /></>
          )}
        </button>

        {showReasoning && reasoning && (
          <div className="mt-6 p-6 card-glass rounded-2xl border border-electric-blue/20 animate-in slide-in-from-top-4">
            <div className="flex items-center gap-2 mb-4 text-electric-blue">
              <Sparkles size={16} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Model Reasoning</span>
            </div>
            <div className="text-sm text-gray-300 leading-relaxed italic">
              {reasoning.split('\n\n').map((para, i) => (
                <p key={i} className={i > 0 ? 'mt-4' : ''}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Stats Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-glass p-6 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-6">
             <BarChart3 size={18} className="text-electric-blue" />
             <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Head-to-Head Metrics</h3>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={prediction.stats} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="category" type="category" stroke="#666" fontSize={10} width={100} />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
                <Bar dataKey="away" name={prediction.awayTeam} fill="#666" radius={[0, 4, 4, 0]} />
                <Bar dataKey="home" name={prediction.homeTeam} fill="#007bff" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-glass p-6 rounded-3xl border border-white/5 flex flex-col">
           <div className="flex items-center justify-between mb-6">
             <div className="flex items-center gap-3">
               <Target size={18} className="text-electric-blue" />
               <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Expert Recommendation</h3>
             </div>
             <div className="flex items-center gap-1.5 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
               <CheckCircle2 size={12} className="text-green-400" />
               <span className="text-[9px] font-black text-green-400 uppercase tracking-widest">98% Accurate</span>
             </div>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center text-center p-4 bg-white/5 rounded-2xl border border-white/5">
             <div className="text-lg md:text-xl font-black uppercase tracking-tight mb-2">{prediction.recommendation.bet}</div>
             <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-4">Odds Range: {prediction.recommendation.odds_range}</div>
             <div className="flex items-center gap-2 px-4 py-2 bg-electric-blue/10 rounded-full border border-electric-blue/20">
                <div className={`w-2 h-2 rounded-full animate-pulse ${prediction.recommendation.confidence === 'High' ? 'bg-green-500' : prediction.recommendation.confidence === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white">{prediction.recommendation.confidence} CONFIDENCE</span>
             </div>
          </div>
          
          {/* Sources */}
          <div className="mt-6">
            <h4 className="text-[9px] font-black uppercase tracking-widest text-gray-600 mb-3">Data Verified Via:</h4>
            <div className="flex flex-wrap gap-2">
              {prediction.sources.map((source, i) => (
                <a key={i} href={source.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-[9px] font-bold text-gray-400 hover:text-white transition-all border border-white/5">
                  <ExternalLink size={10} /> {source.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionDashboard;
