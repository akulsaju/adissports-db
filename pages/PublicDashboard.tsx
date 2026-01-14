
import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../store/DataContext';
import HouseLeaderboard from '../components/HouseLeaderboard';
import { HOUSE_CONFIG } from '../constants';

const PublicDashboard: React.FC = () => {
  const { state } = useData();
  const recentResults = state.results.slice(-5).reverse();
  const upcomingEvents = state.events.filter(e => !e.isCompleted).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Main Column */}
        <div className="lg:w-2/3 space-y-8">
          
          {/* Welcome Banner */}
          <section className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-2">Sports Day 2026</h2>
              <p className="text-blue-100 max-w-md">Live results, house rankings, and event updates for Abu Dhabi Indian School, Branch 1, Al Wathba.</p>
              <div className="mt-6 flex space-x-4">
                <Link to="/results" className="bg-white text-blue-900 px-6 py-2 rounded-full font-bold hover:bg-blue-50 transition-colors">View Results</Link>
                <Link to="/leaderboards" className="bg-blue-800/50 backdrop-blur text-white border border-blue-700 px-6 py-2 rounded-full font-bold hover:bg-blue-800/80 transition-colors">Leaderboards</Link>
              </div>
            </div>
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          </section>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center mr-2">📅</span>
                Upcoming Events
              </h3>
              <div className="space-y-3">
                {upcomingEvents.length > 0 ? upcomingEvents.map(event => (
                  <div key={event.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <div>
                      <p className="font-semibold text-sm">{event.name}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">{event.category} • {event.time}</p>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold">SOON</span>
                  </div>
                )) : <p className="text-slate-500 text-sm italic">No upcoming events scheduled.</p>}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mr-2">🏆</span>
                Latest Results
              </h3>
              <div className="space-y-3">
                {recentResults.length > 0 ? recentResults.map(res => {
                  const houseConfig = HOUSE_CONFIG[res.house];
                  return (
                    <div key={res.id} className="flex items-center p-3 bg-slate-50 rounded-xl border-l-4" style={{ borderColor: houseConfig.color }}>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{res.studentName}</p>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">#{res.position} in {state.events.find(e => e.id === res.eventId)?.name}</p>
                      </div>
                      <span className="text-sm font-bold text-slate-900">+{res.points} pts</span>
                    </div>
                  );
                }) : <p className="text-slate-500 text-sm italic">Results will appear as events conclude.</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mr-3">📊</span>
              House Standings
            </h3>
            <HouseLeaderboard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicDashboard;
