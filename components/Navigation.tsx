import React, { useState } from 'react';
import { UserRole } from '../types';

interface NavigationProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  userRole: UserRole;
  onLogout: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentTab, setCurrentTab, userRole, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'map', label: 'Mapa de Picos', icon: (active: boolean) => (
      <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z"/></svg>
    )},
    { id: 'pickup', label: 'Sessões', icon: (active: boolean) => (
       // Icon resembling a group or spot gathering
       <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
    )},
    { id: 'calendar', label: 'Batalhas', icon: (active: boolean) => (
      // Swords or VS icon
      <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M3.57 6.85c1.06-2.29 2.97-4.07 5.3-4.99L2.5 13.5l1.07 1.07 3.19-6.38c.92 2.33 2.7 4.24 4.99 5.3L5.35 20l1.07 1.07 6.64-6.37c2.29 1.06 4.07 2.97 4.99 5.3l6.37-6.37-1.07-1.07-3.19 6.38c-.92-2.33-2.7-4.24-4.99-5.3L20.57 6.85 19.5 5.78 12.86 12.15c-2.29-1.06-4.07-2.97-4.99-5.3L1.5 13.22l1.07 1.07 1-1.44z"/></svg>
    )},
    { id: 'market', label: 'Crews', icon: (active: boolean) => (
       <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-2.5l7.51-3.22-7.52-4.38.01 7.6z"/></svg>
    )},
    { id: 'team', label: 'Minha Crew', icon: (active: boolean) => (
      // Shield/Badge icon
      <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
    )},
    { id: 'feed', label: 'Feed Social', icon: (active: boolean) => (
      <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/></svg>
    )},
    { id: 'rank', label: 'Rankings', icon: (active: boolean) => (
       <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M16 11V3H8v6H2v12h20V11h-6zm-6-6h4v14h-4V5zm-6 6h4v8H4v-8zm16 8h-4v-6h4v6z"/></svg>
    )},
    { id: 'profile', label: 'Skater', icon: (active: boolean) => (
       <svg className={`w-6 h-6 transition-colors duration-300 ${active ? 'fill-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'fill-gray-400 group-hover:fill-gray-200'}`} viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
    )},
  ];

  const MenuContent = () => (
      <div className="flex flex-col h-full">
         <div className="mb-10 px-2">
            <h1 className="text-4xl font-display font-bold text-white tracking-wider">
            SKATE<span className="text-neon">-DOM</span>
            </h1>
            <p className="text-xs text-gray-500 tracking-widest mt-1 uppercase">Domine o Pico</p>
        </div>
        
        <div className="flex flex-col gap-2 flex-1 overflow-y-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                  setCurrentTab(item.id);
                  setIsMobileMenuOpen(false);
              }}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${
                currentTab === item.id
                  ? 'bg-white/10 border border-neon/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]'
                  : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className={`transform transition-transform duration-300 ${currentTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {item.icon(currentTab === item.id)}
              </div>
              <span className={`text-sm font-bold uppercase tracking-wide ${currentTab === item.id ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                  {item.label}
              </span>
              
              {/* Active Indicator Line */}
              {currentTab === item.id && (
                  <div className="ml-auto w-1 h-4 bg-neon rounded-full shadow-[0_0_8px_#22d3ee]"></div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-auto">
            <button 
                onClick={onLogout} 
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors w-full group mb-4"
            >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 01-3-3h4a3 3 0 013 3v1" /></svg>
                <span className="text-sm font-bold uppercase">Sair</span>
            </button>

            {/* CREDITS SECTION */}
            <div className="px-4 py-3 border-t border-white/5 text-center">
                <p className="text-[9px] text-gray-500 uppercase tracking-wide font-medium leading-relaxed">
                    Powered by <br/>
                    <span className="text-gray-300 font-bold">DS Company</span>
                </p>
                <p className="text-[8px] text-gray-600 mt-1">Dev: João Layon</p>
            </div>
        </div>
      </div>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR (md:flex) */}
      <nav className="hidden md:flex flex-col w-64 bg-pitch-950 border-r border-white/10 h-screen fixed left-0 top-0 p-6 z-50">
         <MenuContent />
      </nav>

      {/* MOBILE HAMBURGER BUTTON (Visible only on mobile) */}
      <div className="md:hidden fixed top-5 left-5 z-[100] transition-opacity duration-300">
         <button 
            id="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            className="bg-black/60 backdrop-blur-md p-3 rounded-full border border-white/20 text-white shadow-lg active:scale-95 transition-all"
         >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
         </button>
      </div>

      {/* MOBILE DRAWER (Overlay) */}
      {/* Backdrop */}
      <div 
        className={`md:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-[200] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Side Panel */}
      <div className={`md:hidden fixed top-0 left-0 h-full w-3/4 max-w-xs bg-pitch-950 border-r border-white/10 p-6 z-[201] shadow-2xl transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <MenuContent />
          <button 
             onClick={() => setIsMobileMenuOpen(false)}
             className="absolute top-4 right-4 text-gray-500 hover:text-white p-2"
          >
             ✕
          </button>
      </div>
    </>
  );
};