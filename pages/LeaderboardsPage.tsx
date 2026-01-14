
import React from 'react';
import { useData } from '../store/DataContext';
import HouseLeaderboard from '../components/HouseLeaderboard';
import { HOUSE_CONFIG } from '../constants';

const LeaderboardsPage: React.FC = () => {
  const { getHouseLeaderboard, state } = useData();
  const rankings = getHouseLeaderboard();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <header className="text-center space-y-2">
          <h2 className="text-4xl font-extrabold text-slate-900">House Championship</h2>
          <p className="text-slate-500">Real-time standings based on points earned across all sports categories.</p>
        </header>

        {/* Hero Standings */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end pt-20">
          {/* Spring - 4th (example logic) */}
          <div className="order-4 md:order-1 h-32 bg-white rounded-t-2xl border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center relative">
            <div className="absolute -top-12 w-16 h-16 bg-slate-200 rounded-full border-4 border-white shadow flex items-center justify-center text-xl font-bold text-slate-500">4</div>
            <p className="font-bold text-slate-700">{rankings[3]?.name}</p>
            <p className="text-xs font-bold text-slate-400 uppercase">{rankings[3]?.points} PTS</p>
          </div>
          
          {/* Winter - 2nd */}
          <div className="order-2 h-48 bg-white rounded-t-2xl border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center relative">
            <div className="absolute -top-16 w-20 h-20 bg-slate-300 rounded-full border-4 border-white shadow flex items-center justify-center text-2xl font-bold text-slate-600">2</div>
            <p className="font-bold text-slate-700">{rankings[1]?.name}</p>
            <p className="text-xs font-bold text-slate-400 uppercase">{rankings[1]?.points} PTS</p>
          </div>

          {/* Summer - 1st */}
          <div className="order-1 md:order-3 h-64 bg-white rounded-t-2xl border-t-8 border-amber-400 border-x border-slate-200 shadow-lg p-4 flex flex-col items-center justify-center relative">
            <div className="absolute -top-20 w-24 h-24 bg-amber-400 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-4xl font-bold text-white">1</div>
            <p className="font-bold text-xl text-slate-800">{rankings[0]?.name}</p>
            <p className="text-sm font-bold text-amber-600 uppercase tracking-widest">{rankings[0]?.points} PTS</p>
            <span className="mt-2 px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full">CURRENT LEAD</span>
          </div>

          {/* Autumn - 3rd */}
          <div className="order-3 md:order-4 h-40 bg-white rounded-t-2xl border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center relative">
            <div className="absolute -top-14 w-18 h-18 bg-orange-200 rounded-full border-4 border-white shadow flex items-center justify-center text-xl font-bold text-orange-600">3</div>
            <p className="font-bold text-slate-700">{rankings[2]?.name}</p>
            <p className="text-xs font-bold text-slate-400 uppercase">{rankings[2]?.points} PTS</p>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
          <h3 className="text-2xl font-bold mb-8">Points Progress</h3>
          <HouseLeaderboard />
        </div>

        {/* Top Performers */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900">Individual Top Performers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Track', 'Field', 'Relay'].map(type => (
              <div key={type} className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="text-lg font-bold text-slate-700 mb-4">{type} Events</h4>
                <div className="space-y-4">
                  {state.results
                    .filter(r => state.events.find(e => e.id === r.eventId)?.type === type)
                    .sort((a,b) => b.points - a.points)
                    .slice(0, 3)
                    .map((res, i) => (
                      <div key={res.id} className="flex items-center space-x-3">
                        <span className="text-slate-400 font-bold w-4">{i+1}.</span>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-800">{res.studentName}</p>
                          <p className="text-[10px] font-bold uppercase text-slate-500">{res.house} • {res.points} Pts</p>
                        </div>
                      </div>
                    ))}
                  {state.results.length === 0 && <p className="text-xs italic text-slate-400">Waiting for events...</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LeaderboardsPage;
