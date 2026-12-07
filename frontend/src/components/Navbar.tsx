import React from 'react';
import { Menu, Bell, Database } from 'lucide-react';

interface NavbarProps {
  onOpenMobileSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileSidebar }) => {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 sm:px-6 backdrop-blur-xs shadow-2xs">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <span className="text-xs font-semibold tracking-wide text-slate-700">
            Predictive Landslide Risk Assessment Framework
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Data Not Connected — Demo Mode Status Indicator */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800">
          <Database className="h-3.5 w-3.5 text-amber-600" />
          <span>Data Not Connected — Demo Mode</span>
        </div>

        {/* Notifications Icon Button */}
        <button
          className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="View notifications"
        >
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};
