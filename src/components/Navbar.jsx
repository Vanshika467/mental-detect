import { Link, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Analyze', path: '/analyze' },
    { name: 'Discover', path: '/discover' },
    { name: 'Relax', path: '/relax' },
    { name: 'History', path: '/history' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <header className="w-full border-b border-white/[0.05] bg-[#06080f]/90 backdrop-blur-xl px-8 py-4 flex items-center justify-between sticky top-0 z-40">
        {/* Left: App logo */}
        <div className="flex items-center gap-3 w-1/4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Activity className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="text-white font-bold tracking-tight text-xl hidden sm:block">MindGuard</span>
        </div>

        {/* Center: Navigation Links */}
        <nav className="flex items-center gap-6 justify-center flex-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`text-base font-medium transition-all duration-300 py-2 relative group ${
                  isActive 
                    ? 'text-indigo-400' 
                    : 'text-slate-400 hover:text-indigo-300'
                }`}
              >
                {item.name}
                {/* Active Underline Glow */}
                {isActive && (
                  <span className="absolute -bottom-4 left-0 w-full h-0.5 bg-indigo-500 rounded-full shadow-[0_-2px_10px_rgba(99,102,241,0.8)]" />
                )}
                {/* Hover Underline */}
                {!isActive && (
                  <span className="absolute -bottom-4 left-0 w-0 h-0.5 bg-indigo-400/50 rounded-full transition-all duration-300 group-hover:w-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right side placeholder to keep center navigation truly centered */}
        <div className="w-1/4 hidden md:block"></div>
      </header>

    </>
  );
}
