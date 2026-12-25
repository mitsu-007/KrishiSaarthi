import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Sprout, Menu, X, LogIn, LogOut, User, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../Button/Button';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { isLoggedIn, user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Recommendation', path: '/recommendation' },
    { label: 'Learning', path: '/learning' },
    { label: 'Assistant', path: '/assistant' },
    { label: 'About', path: '/about' }
  ];

  const handleLogout = async () => {
    await logoutUser();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 w-full px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-300">
      <div className="bg-[#0A1914]/45 backdrop-blur-md border border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-[20px] px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between transition-all">
        {/* Logo */}
        <NavLink
          to="/"
          state={{ fromNavbar: true }}
          id="nav-logo"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0A9F6E] flex items-center justify-center text-white shadow-md shadow-emerald-950/40 group-hover:scale-105 transition-transform duration-200 border border-emerald-400/20">
            <Sprout className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-black tracking-tight text-white group-hover:text-emerald-400 transition-colors">
              KrishiSaarthi
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase text-emerald-400 -mt-0.5 sm:-mt-1">
              Kisan Crop Smart Portal
            </span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 p-1 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/10 relative">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                state={{ fromNavbar: true }}
                id={`nav-${item.label.toLowerCase()}`}
                className={`relative px-4 py-2 rounded-xl text-sm transition-colors duration-200 ${
                  isActive
                    ? 'text-emerald-400 font-bold'
                    : 'text-white/80 hover:text-white hover:bg-white/10 font-medium'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktop-active-nav-indicator"
                    className="absolute inset-0 bg-white/15 backdrop-blur-md rounded-xl border border-white/20 shadow-xs"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Section - Auth */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn && user ? (
            <div className="relative">
              <button
                id="btn-user-menu"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-200 text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer shadow-xs"
              >
                <div className="w-7 h-7 rounded-full bg-[#0A9F6E] text-white flex items-center justify-center font-bold shadow-xs">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-emerald-300 font-bold">{user.mobileNumber}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-white/70 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#0B1F18]/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 py-2 z-50 animate-dropdown text-white">
                  <div className="px-4 py-2 border-b border-white/10">
                    <p className="text-[11px] text-white/60 font-medium">Logged in as</p>
                    <p className="text-xs font-bold text-white truncate">{user.mobileNumber}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    id="btn-logout"
                    className="w-full text-left px-4 py-2 text-xs text-rose-400 font-semibold hover:bg-rose-500/20 flex items-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button
              variant="primary"
              size="sm"
              id="btn-nav-login"
              className="!rounded-lg"
              onClick={() => navigate('/login')}
              leftIcon={<LogIn className="w-4 h-4" />}
            >
              Login
            </Button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-xl text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0B1F18]/90 backdrop-blur-xl border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.4)] rounded-2xl sm:rounded-3xl mt-2 px-4 pt-3 pb-5 space-y-3 animate-dropdown text-white">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  state={{ fromNavbar: true }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`relative px-4 py-3 rounded-xl text-sm transition-colors duration-200 flex items-center justify-between ${
                    isActive
                      ? 'text-emerald-400 font-bold'
                      : 'text-white/80 hover:bg-white/10 font-medium'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="mobile-active-nav-indicator"
                      className="absolute inset-0 bg-white/15 border border-white/20 shadow-xs rounded-xl"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10">
            {isLoggedIn && user ? (
              <div className="space-y-2">
                <div className="px-4 py-2 bg-white/10 rounded-xl flex items-center justify-between border border-white/15">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <User className="w-4 h-4 text-emerald-400" />
                    <span>{user.mobileNumber}</span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
                    Active
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="md"
                  className="w-full !text-rose-400 !border-rose-500/40 hover:!bg-rose-500/20"
                  onClick={handleLogout}
                  leftIcon={<LogOut className="w-4 h-4" />}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate('/login');
                }}
                leftIcon={<LogIn className="w-4 h-4" />}
              >
                Login
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};



