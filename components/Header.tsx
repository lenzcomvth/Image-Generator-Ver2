
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-4 px-4 lg:px-8 border-b border-slate-700/50">
      <div className="container mx-auto flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full flex-shrink-0"></div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Nano Banana <span className="text-yellow-400">Image Studio</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
