
import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { Link } from 'react-router-dom';
import { Student } from '../types';

const AdminDashboard: React.FC = () => {
  const { state, bulkImportStudents, exportToCSV } = useData();
  const [importLog, setImportLog] = useState<string | null>(null);

  const stats = [
    { label: 'Total Events', value: state.events.length, icon: '📅', color: 'bg-blue-100 text-blue-600' },
    { label: 'Registered Students', value: state.students.length, icon: '👥', color: 'bg-indigo-100 text-indigo-600' },
    { label: 'Completed Events', value: state.events.filter(e => e.isCompleted).length, icon: '✅', color: 'bg-emerald-100 text-emerald-600' },
    { label: 'Total Results', value: state.results.length, icon: '🏆', color: 'bg-amber-100 text-amber-600' },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const rows = text.split('\n').map(row => row.split(','));
        const headers = rows[0];
        
        // Basic validation of CSV headers
        if (headers[0].trim() !== 'GR No.' || headers[1].trim() !== 'Name') {
          throw new Error('Invalid CSV format. Expected: GR No., Name, Grade, House');
        }

        const newStudents: Student[] = rows.slice(1)
          .filter(row => row.length >= 4 && row[0].trim())
          .map(row => ({
            grNo: row[0].trim(),
            name: row[1].trim(),
            grade: row[2].trim(),
            house: row[3].trim() as any,
          }));

        bulkImportStudents(newStudents);
        setImportLog(`Successfully imported ${newStudents.length} students.`);
      } catch (err: any) {
        setImportLog(`Error: ${err.message}`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Admin Panel</h2>
          <p className="text-slate-500">Welcome, {state.currentUser?.name} ({state.currentUser?.role})</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/change-password" title="Settings" className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">
            ⚙️
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {stats.map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center text-2xl mb-4`}>
              {s.icon}
            </div>
            <p className="text-slate-500 text-sm font-medium">{s.label}</p>
            <p className="text-3xl font-bold text-slate-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold mb-6">Bulk Operations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl">
                <h4 className="font-bold text-slate-800 mb-2">Import Students</h4>
                <p className="text-xs text-slate-500 mb-4">Upload CSV (GR No., Name, Grade, House)</p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                {importLog && <p className="mt-3 text-xs font-bold text-blue-600">{importLog}</p>}
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-slate-800 mb-2">Export Data</h4>
                  <p className="text-xs text-slate-500 mb-4">Download system records to CSV</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => exportToCSV(state.students, 'adis_students_export')}
                    className="flex-1 px-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold hover:bg-slate-100"
                  >
                    Export Students
                  </button>
                  <button
                    onClick={() => exportToCSV(state.results, 'adis_results_export')}
                    className="flex-1 px-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold hover:bg-slate-100"
                  >
                    Export Results
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold mb-6">Staff Shortcuts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/admin/events" className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl text-center group">
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">🗓️</div>
                <p className="font-bold text-indigo-700">Manage Events</p>
              </Link>
              <Link to="/admin/results-entry" className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-center group">
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">📝</div>
                <p className="font-bold text-emerald-700">Enter Results</p>
              </Link>
              {state.currentUser?.role === 'Admin' && (
                <Link to="/admin/users" className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-center group">
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">👤</div>
                  <p className="font-bold text-amber-700">User Management</p>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Audit Log / Activity */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 h-full">
            <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {state.results.slice(-6).reverse().map(res => (
                <div key={res.id} className="flex space-x-3 items-start border-l-2 border-slate-100 pl-4 py-1">
                  <div className="flex-1">
                    <p className="text-xs text-slate-500"><span className="font-bold text-slate-800">Result Recorded:</span> {res.studentName} secured Pos {res.position}</p>
                    <p className="text-[10px] text-slate-400 mt-1">Just now</p>
                  </div>
                </div>
              ))}
              {state.results.length === 0 && <p className="text-slate-400 text-sm italic">No recent activity to display.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
