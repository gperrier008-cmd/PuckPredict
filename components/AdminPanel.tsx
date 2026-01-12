
import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  BarChart3, 
  Database, 
  Activity, 
  Terminal, 
  Settings,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { NHLPrediction, QueryLog } from '../types';

interface Props {
  onManualPrediction: (p: NHLPrediction) => void;
}

const MOCK_LOGS: QueryLog[] = [
  { id: '1', timestamp: '2 mins ago', query: 'Leafs vs Bruins', user: 'anon_442', status: 'Success' },
  { id: '2', timestamp: '5 mins ago', query: 'Stanley Cup winner probability', user: 'pro_user_99', status: 'Success' },
  { id: '3', timestamp: '12 mins ago', query: 'McDavid points tonight', user: 'anon_221', status: 'Error' },
  { id: '4', timestamp: '15 mins ago', query: 'Rangers moneyline', user: 'pro_user_12', status: 'Success' },
];

const AdminPanel: React.FC<Props> = ({ onManualPrediction }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'overrides' | 'logs'>('stats');

  const createMockPrediction = () => {
    const mock: NHLPrediction = {
      homeTeam: "ADMIN_OVERRIDE_HOME",
      awayTeam: "ADMIN_OVERRIDE_AWAY",
      homeProb: 75,
      awayProb: 25,
      projectedScore: { home: 5, away: 2 },
      keyInsights: ["Admin manually injected this data", "Testing system overrides", "Confidence high"],
      recommendation: {
        bet: "Home ML (Admin Special)",
        confidence: 'High',
        odds_range: "-150 to -180"
      },
      stats: [
        { category: "Admin Index", home: 99, away: 45 },
        { category: "Power Level", home: 88, away: 22 }
      ],
      sources: [{ title: "Admin Console", uri: "#" }]
    };
    onManualPrediction(mock);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-electric-blue rounded-2xl shadow-[0_0_20px_rgba(0,123,255,0.4)]">
          <Shield className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tighter">Command Center</h2>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">System Administrator Privileges Active</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Nav */}
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'stats' ? 'bg-electric-blue text-white shadow-lg' : 'hover:bg-white/5 text-gray-400'}`}
          >
            <BarChart3 size={18} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('overrides')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'overrides' ? 'bg-electric-blue text-white shadow-lg' : 'hover:bg-white/5 text-gray-400'}`}
          >
            <Settings size={18} /> Overrides
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'logs' ? 'bg-electric-blue text-white shadow-lg' : 'hover:bg-white/5 text-gray-400'}`}
          >
            <Database size={18} /> Query Logs
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card-glass p-6 rounded-3xl border-l-4 border-electric-blue">
                <div className="flex justify-between items-start mb-4">
                  <Users className="text-electric-blue" size={20} />
                  <span className="text-[10px] text-green-400 font-bold">+12%</span>
                </div>
                <div className="text-2xl font-black italic">1,284</div>
                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Active Users</div>
              </div>
              <div className="card-glass p-6 rounded-3xl border-l-4 border-green-500">
                <div className="flex justify-between items-start mb-4">
                  <Activity className="text-green-500" size={20} />
                  <span className="text-[10px] text-green-400 font-bold">STABLE</span>
                </div>
                <div className="text-2xl font-black italic">99.9%</div>
                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">API Uptime</div>
              </div>
              <div className="card-glass p-6 rounded-3xl border-l-4 border-yellow-500">
                <div className="flex justify-between items-start mb-4">
                  <Terminal className="text-yellow-500" size={20} />
                  <span className="text-[10px] text-gray-500 font-bold">BETA</span>
                </div>
                <div className="text-2xl font-black italic">GEMINI-3</div>
                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Active Model</div>
              </div>
            </div>
          )}

          {activeTab === 'overrides' && (
            <div className="card-glass p-8 rounded-3xl space-y-6">
              <div>
                <h3 className="text-lg font-bold mb-2 italic">Manual Result Injection</h3>
                <p className="text-sm text-gray-400">Force the system to display a specific prediction result for quality assurance or fixed expert tips.</p>
              </div>
              <button 
                onClick={createMockPrediction}
                className="bg-white text-black px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-electric-blue hover:text-white transition-all shadow-xl"
              >
                Inject Test Prediction
              </button>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="card-glass rounded-3xl overflow-hidden border border-white/5">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/5 uppercase tracking-widest text-gray-500 font-black">
                  <tr>
                    <th className="px-6 py-4">Timestamp</th>
                    <th className="px-6 py-4">Query</th>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {MOCK_LOGS.map((log) => (
                    <tr key={log.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-gray-400">{log.timestamp}</td>
                      <td className="px-6 py-4 font-bold">{log.query}</td>
                      <td className="px-6 py-4 text-gray-400">{log.user}</td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center gap-1 font-black ${log.status === 'Success' ? 'text-green-500' : 'text-red-500'}`}>
                          {log.status === 'Success' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
