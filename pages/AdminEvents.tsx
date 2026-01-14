
import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { Event, EventType } from '../types';

const AdminEvents: React.FC = () => {
  const { state, addEvent, updateEvent, deleteEvent } = useData();
  const [isAdding, setIsAdding] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    type: EventType.TRACK,
    date: '',
    time: '',
    category: 'U14 Boys',
    maxParticipants: 8
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEvent) {
      updateEvent({ ...editingEvent, ...formData });
      setEditingEvent(null);
    } else {
      addEvent({
        ...formData,
        id: `event-${Date.now()}`,
        isCompleted: false
      });
      setIsAdding(false);
    }
    setFormData({ name: '', type: EventType.TRACK, date: '', time: '', category: 'U14 Boys', maxParticipants: 8 });
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      name: event.name,
      type: event.type,
      date: event.date,
      time: event.time,
      category: event.category,
      maxParticipants: event.maxParticipants
    });
    setIsAdding(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Manage Events</h2>
          <p className="text-slate-500">Add or reschedule sporting events</p>
        </div>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} className="bg-blue-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-800">
            + New Event
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl mb-8">
          <h3 className="text-xl font-bold mb-6">{editingEvent ? 'Edit Event' : 'Create New Event'}</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <label className="block text-sm font-bold text-slate-700 mb-2">Event Name</label>
              <input
                type="text"
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                placeholder="e.g. 100m Sprint"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
              <input
                type="text"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Type</label>
              <select
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as EventType })}
              >
                <option value={EventType.TRACK}>Track</option>
                <option value={EventType.FIELD}>Field</option>
                <option value={EventType.RELAY}>Relay</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Date</label>
              <input
                type="date"
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Start Time</label>
              <input
                type="time"
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>
            <div className="lg:col-span-3 flex justify-end space-x-4 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => { setIsAdding(false); setEditingEvent(null); }}
                className="px-6 py-2 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-900 text-white rounded-xl font-bold hover:bg-blue-800"
              >
                {editingEvent ? 'Update Event' : 'Create Event'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.events.map(event => (
          <div key={event.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  event.type === 'Track' ? 'bg-orange-50 text-orange-600' :
                  event.type === 'Field' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {event.type}
                </span>
                {event.isCompleted ? (
                   <span className="text-[10px] font-bold text-emerald-600">COMPLETED</span>
                ) : (
                  <span className="text-[10px] font-bold text-slate-400">UPCOMING</span>
                )}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-1">{event.name}</h3>
              <p className="text-sm text-slate-500 mb-4">{event.category}</p>
              <div className="flex items-center text-xs text-slate-400 space-x-4">
                <span>📅 {event.date}</span>
                <span>⏰ {event.time}</span>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end space-x-3">
              <button onClick={() => handleEdit(event)} className="text-xs font-bold text-blue-600 hover:text-blue-800">Edit</button>
              <button onClick={() => deleteEvent(event.id)} className="text-xs font-bold text-red-600 hover:text-red-800">Delete</button>
            </div>
          </div>
        ))}
        {state.events.length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400 font-medium">No events created yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminEvents;
