import { useState } from 'react';
import Navbar from './components/Navbar';
import MateriSection from './components/MateriSection';
import AnimasiSection from './components/AnimasiSection';
import LatihanSection from './components/LatihanSection';
import KuisSection from './components/KuisSection';
import {
  AnimationFocusStage,
  AppSection,
  CycleStageId,
} from './types/learning';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('materi');
  const [animasiFocusStage, setAnimasiFocusStage] =
    useState<AnimationFocusStage>('semua');

  const navigateTo = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToAnimasi = (stageId?: CycleStageId) => {
    setAnimasiFocusStage(stageId ?? 'semua');
    navigateTo('animasi');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAFE] text-slate-900 pb-16 md:pb-0">
      <Navbar activeSection={activeSection} onSelectSection={navigateTo} />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {activeSection === 'materi' && (
          <MateriSection
            onGoToAnimasi={handleGoToAnimasi}
            onGoToLatihan={() => navigateTo('latihan')}
          />
        )}

        {activeSection === 'animasi' && (
          <AnimasiSection initialFocusStage={animasiFocusStage} />
        )}

        {activeSection === 'latihan' && (
          <LatihanSection onGoToKuis={() => navigateTo('kuis')} />
        )}

        {activeSection === 'kuis' && (
          <KuisSection onGoToMateri={() => navigateTo('materi')} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Media Pembelajaran Interaktif IPAS Kelas 5 SD · Topik Siklus Air
          </span>
          <div className="flex items-center gap-4 font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => navigateTo('materi')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => handleGoToAnimasi()}
              className="hover:text-sky-700 cursor-pointer"
            >
              Animasi
            </button>
            <button
              type="button"
              onClick={() => navigateTo('latihan')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Latihan
            </button>
            <button
              type="button"
              onClick={() => navigateTo('kuis')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Kuis
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
