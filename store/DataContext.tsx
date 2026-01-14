
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, User, Student, Event, Result, HouseName, HouseStats } from '../types';
import { INITIAL_ADMIN, DEFAULT_POINTS } from '../constants';

interface DataContextType {
  state: AppState;
  login: (username: string, passwordHash: string) => boolean;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  addUser: (user: User) => void;
  deleteUser: (id: string) => void;
  addEvent: (event: Event) => void;
  updateEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  addResult: (result: Result) => void;
  bulkImportStudents: (students: Student[]) => void;
  getHouseLeaderboard: () => HouseStats[];
  exportToCSV: (data: any[], filename: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const STORAGE_KEY = 'adis_sports_data';

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      users: [INITIAL_ADMIN],
      students: [],
      events: [],
      results: [],
      currentUser: null,
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const login = (username: string, passwordHash: string) => {
    const user = state.users.find(u => u.username === username && u.passwordHash === passwordHash);
    if (user) {
      setState(prev => ({ ...prev, currentUser: user }));
      return true;
    }
    return false;
  };

  const logout = () => setState(prev => ({ ...prev, currentUser: null }));

  const updateUser = (updatedUser: Partial<User>) => {
    setState(prev => ({
      ...prev,
      users: prev.users.map(u => u.id === (updatedUser.id || prev.currentUser?.id) ? { ...u, ...updatedUser } : u),
      currentUser: prev.currentUser?.id === (updatedUser.id || prev.currentUser?.id) ? { ...prev.currentUser, ...updatedUser } : prev.currentUser
    }));
  };

  const addUser = (user: User) => setState(prev => ({ ...prev, users: [...prev.users, user] }));
  
  const deleteUser = (id: string) => setState(prev => ({ ...prev, users: prev.users.filter(u => u.id !== id) }));

  const addEvent = (event: Event) => setState(prev => ({ ...prev, events: [...prev.events, event] }));

  const updateEvent = (event: Event) => setState(prev => ({ ...prev, events: prev.events.map(e => e.id === event.id ? event : e) }));

  const deleteEvent = (id: string) => setState(prev => ({ ...prev, events: prev.events.filter(e => e.id !== id) }));

  const addResult = (result: Result) => {
    setState(prev => {
      const filteredResults = prev.results.filter(r => !(r.eventId === result.eventId && r.studentGrNo === result.studentGrNo));
      return { ...prev, results: [...filteredResults, result] };
    });
  };

  const bulkImportStudents = (students: Student[]) => {
    setState(prev => ({ ...prev, students }));
  };

  const getHouseLeaderboard = (): HouseStats[] => {
    const pointsMap: Record<HouseName, number> = {
      Summer: 0,
      Winter: 0,
      Spring: 0,
      Autumn: 0
    };

    state.results.forEach(r => {
      pointsMap[r.house] += r.points;
    });

    const houseColors: Record<HouseName, string> = {
      Summer: '#EAB308',
      Winter: '#1E3A8A',
      Spring: '#15803D',
      Autumn: '#B91C1C'
    };

    return (Object.keys(pointsMap) as HouseName[])
      .map(name => ({
        name,
        points: pointsMap[name],
        rank: 0,
        color: houseColors[name]
      }))
      .sort((a, b) => b.points - a.points)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));
  };

  const exportToCSV = (data: any[], filename: string) => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj => Object.values(obj).join(',')).join('\n');
    const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DataContext.Provider value={{ 
      state, 
      login, 
      logout, 
      updateUser, 
      addUser, 
      deleteUser, 
      addEvent, 
      updateEvent, 
      deleteEvent, 
      addResult, 
      bulkImportStudents, 
      getHouseLeaderboard,
      exportToCSV
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
