import { useState, useRef, useEffect } from 'react';
import { Bell, Sparkles, AlertCircle, Info } from 'lucide-react';

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const notifications = [
    { id: 1, type: 'alert', message: 'Your mood has trended lower over the past 3 days.', time: '2h ago', icon: AlertCircle, color: 'text-orange-400' },
    { id: 2, type: 'insight', message: 'You usually feel better on weekends. Plan something fun!', time: '1d ago', icon: Sparkles, color: 'text-indigo-400' },
    { id: 3, type: 'system', message: 'New breathing exercises are now available.', time: '2d ago', icon: Info, color: 'text-blue-400' },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-full hover:bg-white/[0.05] transition-colors"
      >
        <Bell className="w-5 h-5 text-slate-300 hover:text-white transition-colors" />
        <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500 border-2 border-[#06080f]" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-4 w-80 bg-[#0b0e17]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
          <div className="p-4 border-b border-white/[0.05] flex justify-between items-center bg-white/[0.02]">
            <h3 className="font-bold text-white text-sm">Notifications</h3>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-medium">3 New</span>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map(n => {
              const Icon = n.icon;
              return (
                <div key={n.id} className="p-4 border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors cursor-pointer flex gap-3 items-start">
                  <div className={`mt-0.5 ${n.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-200 leading-snug">{n.message}</p>
                    <p className="text-[10px] text-slate-500 mt-1.5">{n.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  );
}
