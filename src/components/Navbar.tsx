import { BookOpen, PlayCircle, ClipboardCheck, Award } from 'lucide-react';
import { AppSection } from '../types/learning';

interface NavbarProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
}

const NAV_ITEMS: { id: AppSection; label: string; icon: typeof BookOpen }[] = [
  { id: 'materi', label: 'Materi', icon: BookOpen },
  { id: 'animasi', label: 'Animasi', icon: PlayCircle },
  { id: 'latihan', label: 'Latihan', icon: ClipboardCheck },
  { id: 'kuis', label: 'Kuis', icon: Award },
];

export default function Navbar({ activeSection, onSelectSection }: NavbarProps) {
  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onSelectSection('materi')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-sky-800 hover:text-sky-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
          >
            Siklus Air IPAS 5
          </button>

          <nav
            aria-label="Menu Utama"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded ${
                    isActive
                      ? 'text-sky-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-sky-600 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                onSelectSection(activeSection === 'kuis' ? 'animasi' : 'kuis')
              }
              className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 shadow-xs"
            >
              {activeSection === 'kuis' ? 'Buka Animasi' : 'Mulai Kuis'}
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Navigasi Cepat"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`min-h-[44px] min-w-[64px] px-3 py-1 flex flex-col items-center justify-center gap-0.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'text-sky-700 bg-sky-50'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
