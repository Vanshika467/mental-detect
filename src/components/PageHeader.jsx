import { useLocation } from 'react-router-dom';

export default function PageHeader({ title, subtitle, rightContent }) {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div>
        <div className="text-[11px] font-mono font-medium text-indigo-400/80 mb-3 uppercase tracking-wider bg-indigo-500/10 inline-block px-2.5 py-1 rounded-md border border-indigo-500/20">
          {pathname === '/' ? 'Home' : `Home / ${pathname.substring(1)}`}
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-gray-400 mt-4 text-lg max-w-2xl">{subtitle}</p>}
      </div>

      {rightContent && (
        <div className="flex items-center gap-4">
          {rightContent}
        </div>
      )}
    </div>
  );
}
