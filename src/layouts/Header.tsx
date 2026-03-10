import React from 'react';
import { User, LogOut } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-blue-900 text-white h-16 flex items-center justify-between px-6 shadow-md z-20 relative">
      <div className="flex items-center gap-3">
        {/* Placeholder for Logo if image is available, otherwise text */}
        <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center text-blue-900 font-bold text-lg">
          金
        </div>
        <h1 className="text-xl font-bold tracking-wide">湖北金控</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 cursor-pointer transition-opacity">
          <User size={18} />
          <span>业务专员</span>
        </div>
        <button className="flex items-center gap-1 text-sm bg-blue-800 hover:bg-blue-700 px-3 py-1.5 rounded transition-colors">
          <LogOut size={16} />
          <span>退出</span>
        </button>
      </div>
    </header>
  );
};
