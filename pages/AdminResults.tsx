
import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { DEFAULT_POINTS, HOUSE_CONFIG } from '../constants';

const AdminResults: React.FC = () => {
  const { state, addResult, updateEvent } = useData();
  const [selectedEventId, setSelectedEventId] = useState('');
  
  const selectedEvent = state.events.find(e => e.id === selectedEventId);
  const currentResults = state.results.filter(r => r.eventId === selectedEventId);

  const [form, setForm] = useState({
    grNo: '',
    score: '',
    position: 1
  });

  const handleAddResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    const student = state.students.find(s => s.grNo === form.grNo);
    if (!student) {
      alert('Student with this GR No. not found. Please import students first.');
      return;
    }

    const points = (DEFAULT_POINTS as any)[form.position] || 0;

    addResult({
      id: `res-${Date.now()}`,
      eventId: selectedEventId,
      studentGrNo: student.grNo,
      studentName: student.name,
      house: student.house,
      position: Number(form.position),
      score: form.score,
      points
    });

    setForm({ grNo: '', score: '', position: form.position + 1 });
  };

  const markCompleted = () => {
    if (selectedEvent) {
      updateEvent({ ...selectedEvent, isCompleted: true });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Live Results Entry</h2>
        <p className="text-slate-500">Select an event to record participant outcomes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Event Selection & Entry Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-bold text-slate-700 mb-4">Select Event</label>
            <select
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
            >
              <option value="">-- Choose Event --</option>
              {state.events.filter(e => !e.isCompleted).map(e => (
                <option key={e.id} value={e.id}>{e.name} ({e.category})</option>
              ))}
              {state.events.filter(e => e.isCompleted).map(e => (
                <option key={e.id} value={e.id}>✅ {e.name} (Completed)</option>
              ))}
            </select>
          </div>

          {selectedEvent && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
              <h3 className="text-xl font-bold mb-6">Recording Results</h3>
              <form onSubmit={handleAddResult} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Student GR No.</label>
                  <input
                    type="text"
                    required
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="e.g. 12345"
                    value={form.grNo}
                    onChange={(e) => setForm({ ...form, grNo: e.target.value })}
                  />
                  {form.grNo && !state.students.find(s => s.grNo === form.grNo) && (
                    <p className="mt-1 text-xs text-red-500 font-medium">Student not found in records.</p>
                  )}
                  {form.grNo && state.students.find(s => s.grNo === form.grNo) && (
                    <p className="mt-1 text-xs text-emerald-600 font-bold">Found: {state.students.find(s => s.grNo === form.grNo)?.name}</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Position</label>
                    <input
                      type="number"
                      min="1"
                      required
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      value={form.position}
                      onChange={(e) => setForm({ ...form, position: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Score/Time</label>
                    <input
                      type="text"
                      required
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="e.g. 12.4s"
                      value={form.score}
                      onChange={(e) => setForm({ ...form, score: e.target.value })}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-900 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-800 transition-all active:scale-95 mt-4"
                >
                  Record Result
                </button>
              </form>

              <button
                onClick={markCompleted}
                disabled={currentResults.length === 0 || selectedEvent.isCompleted}
                className="w-full mt-6 py-3 border-2 border-slate-100 rounded-xl text-xs font-bold text-slate-500 hover:border-emerald-100 hover:text-emerald-600 disabled:opacity-50 transition-colors"
              >
                Mark Event as Completed
              </button>
            </div>
          )}
        </div>

        {/* Current Results List */}
        <div className="lg:col-span-2">
          {selectedEvent ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-fit">
              <div className="bg-slate-50 px-8 py-6 border-b border-slate-200">
                <h3 className="text-xl font-bold">{selectedEvent.name} - Live Table</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{selectedEvent.category} • {currentResults.length} Results Logged</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-slate-100">
                      <th className="px-8 py-4">Pos</th>
                      <th className="px-8 py-4">Student</th>
                      <th className="px-8 py-4">House</th>
                      <th className="px-8 py-4">Score</th>
                      <th className="px-8 py-4">Pts</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentResults.sort((a,b) => a.position - b.position).map(res => (
                      <tr key={res.id}>
                        <td className="px-8 py-4 font-bold">#{res.position}</td>
                        <td className="px-8 py-4 font-semibold text-slate-800">{res.studentName}</td>
                        <td className="px-8 py-4">
                           <div className="flex items-center space-x-2">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: HOUSE_CONFIG[res.house].color }}></span>
                            <span className="text-xs font-medium">{res.house}</span>
                          </div>
                        </td>
                        <td className="px-8 py-4 font-mono text-xs">{res.score}</td>
                        <td className="px-8 py-4 font-bold text-blue-600">+{res.points}</td>
                      </tr>
                    ))}
                    {currentResults.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-8 py-12 text-center text-slate-400 italic">No entries yet. Start recording results using the form.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center p-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-400 text-lg">Select an event from the sidebar to record results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminResults;
