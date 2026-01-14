
import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { HOUSE_CONFIG } from '../constants';

const ResultsPage: React.FC = () => {
  const { state } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredEvents = state.events.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || e.type === filterType;
    return matchesSearch && matchesType && e.isCompleted;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Event Results</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search events (e.g., 100m)..."
            className="flex-grow p-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="p-3 border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none min-w-[150px]"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Track">Track</option>
            <option value="Field">Field</option>
            <option value="Relay">Relay</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {filteredEvents.length > 0 ? filteredEvents.map(event => (
          <div key={event.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col md:flex-row md:justify-between md:items-center gap-2">
              <div>
                <h3 className="text-xl font-bold text-slate-800">{event.name}</h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{event.category} • {event.type} • {event.date}</p>
              </div>
              <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold self-start md:self-auto">COMPLETED</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-slate-100">
                    <th className="px-6 py-3">Pos</th>
                    <th className="px-6 py-3">Student</th>
                    <th className="px-6 py-3">House</th>
                    <th className="px-6 py-3">Score/Time</th>
                    <th className="px-6 py-3">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.results.filter(r => r.eventId === event.id).sort((a,b) => a.position - b.position).map(res => (
                    <tr key={res.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          res.position === 1 ? 'bg-amber-100 text-amber-700' :
                          res.position === 2 ? 'bg-slate-200 text-slate-700' :
                          res.position === 3 ? 'bg-orange-100 text-orange-700' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {res.position}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{res.studentName}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: HOUSE_CONFIG[res.house].color }}></span>
                          <span className="text-sm font-medium">{res.house}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-sm">{res.score}</td>
                      <td className="px-6 py-4 font-bold text-blue-600">+{res.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-400 text-lg">No completed events found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;
