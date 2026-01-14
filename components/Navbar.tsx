
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useData } from '../store/DataContext';

const Navbar: React.FC = () => {
  const { state, logout } = useData();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isLoggedIn = !!state.currentUser;

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = isLoggedIn && isAdminRoute ? [
    { name: 'Admin Dashboard', path: '/admin' },
    { name: 'Events', path: '/admin/events' },
    { name: 'Results Entry', path: '/admin/results-entry' },
    ...(state.currentUser?.role === 'Admin' ? [{ name: 'Users', path: '/admin/users' }] : []),
  ] : [
    { name: 'Home', path: '/' },
    { name: 'Leaderboards', path: '/leaderboards' },
    { name: 'Results', path: '/results' },
    { name: 'Admin Login', path: '/admin/login' },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xl">A</div>
            <div>
              <h1 className="text-sm font-bold text-blue-900 leading-tight">ADIS Wathba</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Sports Portal</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-slate-600" onClick={toggleMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-base font-medium text-slate-600 hover:text-blue-600"
            >
              {link.name}
            </Link>
          ))}
          {isLoggedIn && (
            <button
              onClick={() => { handleLogout(); setIsOpen(false); }}
              className="w-full text-left py-2 text-base font-medium text-red-600 hover:text-red-700"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
