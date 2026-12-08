import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';
import { useAuth } from '../hooks/useAuth';
import Badge from '../components/ui/Badge';
import NotificationCenter from '../components/ui/NotificationCenter';

const NAV = [
  { label: 'Dashboard',         to: '/admin/dashboard',        icon: '⊞' },
  { label: 'User Management',   to: '/admin/users',            icon: '👥' },
  { label: 'Departments',       to: '/admin/departments',      icon: '🏛️' },
  { label: 'Skill Taxonomy',    to: '/admin/skills',           icon: '⚡' },
  { label: 'Target Roles',      to: '/admin/target-roles',     icon: '🎯' },
  { label: 'System Config',     to: '/admin/config',           icon: '⚙️' },
  { label: 'Audit Logs',        to: '/admin/audit',            icon: '📋' },
  { label: 'Reports',           to: '/admin/reports',          icon: '📊' },
  { label: 'Settings',          to: '/admin/settings',         icon: '🔧' },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, logout }   = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => { await logout(); navigate('/login'); };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F7FB]">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#001D39]/50 backdrop-blur-xs z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={clsx('fixed inset-y-0 left-0 md:static flex flex-col h-full bg-[#001D39] border-r border-[#0A4174]/30 transition-all duration-300 z-40 md:z-30 shadow-lg flex-shrink-0', mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0', collapsed ? 'w-64 md:w-16' : 'w-64')}>
        <div className={clsx('flex items-center gap-3 px-4 h-16 border-b border-[#0A4174]/30 flex-shrink-0', collapsed && 'justify-center')}>
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#0A4174] border border-[#7BBDE8]/40 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          {!collapsed && <span className="font-display font-bold text-white text-lg tracking-tight">Career<span className="text-[#7BBDE8]">360</span></span>}
        </div>
        {!collapsed && currentUser && (
          <div className="px-4 py-3 border-b border-[#0A4174]/30 flex-shrink-0">
            <p className="text-xs text-[#BDD8E9]/70">Signed in as</p>
            <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
            <Badge variant="primary" size="sm" className="mt-1">Admin</Badge>
          </div>
        )}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/admin/dashboard'} onClick={() => setMobileOpen(false)} title={collapsed ? item.label : undefined}
              className={({ isActive }) => clsx('sidebar-item flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors',
                isActive ? 'bg-[#0A4174] text-white font-semibold border border-[#7BBDE8]/40 shadow-sm' : 'text-[#BDD8E9] hover:text-white hover:bg-[#0A4174]/40',
                collapsed && 'justify-center px-2')}>
              <span className="text-base flex-shrink-0">{item.icon}</span>
              {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>
        {!collapsed && (
          <button onClick={handleLogout} className="m-3 flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#BDD8E9] hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>
            Sign Out
          </button>
        )}
        <button onClick={() => setCollapsed((c) => !c)} aria-label="Toggle sidebar" className="hidden md:flex items-center justify-center h-10 border-t border-[#0A4174]/30 text-[#BDD8E9] hover:text-white hover:bg-[#0A4174]/30 transition-colors flex-shrink-0">
          <svg className={clsx('h-4 w-4 transition-transform duration-300', collapsed && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
        </button>
      </aside>
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-slate-200 bg-white shadow-sm flex-shrink-0 z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <button type="button" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle navigation menu" className="md:hidden p-1.5 rounded-lg text-[#001D39] hover:bg-[#BDD8E9]/30 transition-colors">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
            </button>
            <h1 className="text-sm font-semibold text-[#001D39] truncate">Admin Portal</h1>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-[#E1EFF8] text-[#0A4174] border border-[#BDD8E9]">Career360</span>
          </div>
          <div className="flex items-center gap-3 md:gap-4 flex-shrink-0">
            <NotificationCenter />
            {currentUser && <span className="hidden sm:inline text-xs font-medium text-slate-700">{currentUser.name}</span>}
            <div className="w-8 h-8 rounded-full bg-[#0A4174] flex items-center justify-center text-white text-xs font-bold shadow-sm">
              {currentUser?.name?.[0]?.toUpperCase() || 'A'}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 bg-[#F4F7FB]"><Outlet /></main>
      </div>
    </div>
  );
}
