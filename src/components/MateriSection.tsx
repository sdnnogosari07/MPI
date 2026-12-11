import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Lightbulb,
  Droplets,
  ShieldCheck,
  AlertTriangle,
  PlayCircle,
  Sun,
  Trees,
  Cloud,
  CloudRain,
  Waves,
} from 'lucide-react';
import {
  CYCLE_STAGES,
  WATER_AVAILABILITY_FACTORS,
  WATER_CONSERVATION_ACTIONS,
} from '../data/siklusAirData';
import { CycleStageId } from '../types/learning';

interface MateriSectionProps {
  onGoToAnimasi: (stageId?: CycleStageId) => void;
  onGoToLatihan: () => void;
}

function StageIllustration({ stageId }: { stageId: CycleStageId }) {
  switch (stageId) {
    case 'evaporasi':
      return (
        <svg
          viewBox="0 0 360 230"
          className="w-full h-auto rounded-xl bg-gradient-to-b from-sky-100 via-amber-50 to-sky-200 border border-sky-200"
          role="img"
          aria-label="Ilustrasi Evaporasi: Matahari memanaskan air laut sehingga uap air naik"
        >
          <circle cx="290" cy="52" r="28" fill="#FBBF24" />
          <circle cx="290" cy="52" r="38" fill="#FDE68A" opacity="0.45" />
          <g stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
            <line x1="242" y1="52" x2="228" y2="52" />
            <line x1="255" y1="86" x2="244" y2="97" />
            <line x1="290" y1="98" x2="290" y2="112" />
            <line x1="256" y1="18" x2="245" y2="8" />
          </g>
          <path
            d="M0 168 Q45 156 90 168 T180 168 T270 168 T360 168 L360 230 L0 230 Z"
            fill="#0284C7"
          />
          <path
            d="M0 184 Q45 174 90 184 T180 184 T270 184 T360 184 L360 230 L0 230 Z"
            fill="#0369A1"
            opacity="0.6"
          />
          <g fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
            <path d="M85 152 Q75 128 85 104 Q95 84 85 64" />
            <path d="M145 154 Q135 130 145 106 Q155 86 145 66" />
            <path d="M205 152 Q195 128 205 104 Q215 84 205 64" />
          </g>
          <g fill="#D97706">
            <polygon points="85,56 79,68 91,68" />
            <polygon points="145,58 139,70 151,70" />
            <polygon points="205,56 199,68 211,68" />
          </g>
          <text
            x="180"
            y="208"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="600"
          >
            Air Laut &amp; Sungai Menguap
          </text>
        </svg>
      );

    case 'transpirasi':
      return (
        <svg
          viewBox="0 0 360 230"
          className="w-full h-auto rounded-xl bg-gradient-to-b from-sky-100 to-emerald-50 border border-emerald-200"
          role="img"
          aria-label="Ilustrasi Transpirasi: Tumbuhan melepaskan uap air dari daun"
        >
          <circle cx="62" cy="46" r="22" fill="#FBBF24" />
          <rect x="0" y="180" width="360" height="50" fill="#78350F" opacity="0.85" />
          <path d="M0 180 Q90 170 180 180 T360 180 L360 190 L0 190 Z" fill="#16A34A" />
          <rect x="166" y="120" width="28" height="65" rx="6" fill="#92400E" />
          <circle cx="180" cy="98" r="46" fill="#10B981" />
          <circle cx="144" cy="112" r="32" fill="#059669" />
          <circle cx="216" cy="112" r="32" fill="#059669" />
          <g fill="none" stroke="#059669" strokeWidth="2.8" strokeLinecap="round">
            <path d="M138 72 Q130 52 140 34" />
            <path d="M180 48 Q172 30 182 14" />
            <path d="M222 72 Q214 52 224 34" />
          </g>
          <g fill="#047857">
            <polygon points="140,27 134,38 145,38" />
            <polygon points="182,8 176,19 187,19" />
            <polygon points="224,27 218,38 229,38" />
          </g>
          <text
            x="180"
            y="211"
            textAnchor="middle"
            fill="#FEF3C7"
            fontSize="13"
            fontWeight="600"
          >
            Uap Air Keluar dari Daun (Stomata)
          </text>
        </svg>
      );

    case 'kondensasi':
      return (
        <svg
          viewBox="0 0 360 230"
          className="w-full h-auto rounded-xl bg-gradient-to-b from-slate-200 via-sky-100 to-sky-50 border border-slate-300"
          role="img"
          aria-label="Ilustrasi Kondensasi: Uap air mendingin menjadi titik-titik air membentuk awan"
        >
          <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2">
            <circle cx="128" cy="86" r="34" />
            <circle cx="176" cy="70" r="44" />
            <circle cx="228" cy="86" r="34" />
            <rect x="122" y="84" width="112" height="36" rx="16" stroke="none" />
          </g>
          <g fill="#64748B" opacity="0.2">
            <circle cx="155" cy="96" r="14" />
            <circle cx="205" cy="94" r="16" />
          </g>
          <g fill="#0284C7">
            <circle cx="148" cy="82" r="4" />
            <circle cx="174" cy="68" r="4.5" />
            <circle cx="198" cy="82" r="4" />
            <circle cx="164" cy="96" r="4" />
            <circle cx="188" cy="96" r="4" />
          </g>
          <g fill="none" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 4">
            <path d="M135 190 L150 132" />
            <path d="M180 190 L180 132" />
            <path d="M225 190 L210 132" />
          </g>
          <text
            x="180"
            y="212"
            textAnchor="middle"
            fill="#334155"
            fontSize="13"
            fontWeight="600"
          >
            Uap Mendingin Menjadi Titik Air Awan
          </text>
        </svg>
      );

    case 'presipitasi':
      return (
        <svg
          viewBox="0 0 360 230"
          className="w-full h-auto rounded-xl bg-gradient-to-b from-slate-300 via-sky-100 to-emerald-100 border border-sky-200"
          role="img"
          aria-label="Ilustrasi Presipitasi: Awan mendung menurunkan air hujan ke bumi"
        >
          <g fill="#64748B">
            <circle cx="128" cy="66" r="34" />
            <circle cx="178" cy="52" r="44" />
            <circle cx="230" cy="68" r="32" />
            <rect x="122" y="64" width="114" height="34" rx="14" />
          </g>
          <g stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round">
            <line x1="126" y1="112" x2="118" y2="136" />
            <line x1="160" y1="116" x2="152" y2="140" />
            <line x1="194" y1="112" x2="186" y2="136" />
            <line x1="226" y1="116" x2="218" y2="140" />
            <line x1="142" y1="146" x2="134" y2="170" />
            <line x1="178" y1="148" x2="170" y2="172" />
            <line x1="212" y1="146" x2="204" y2="170" />
          </g>
          <path d="M0 192 Q90 178 180 190 T360 188 L360 230 L0 230 Z" fill="#16A34A" />
          <text
            x="180"
            y="214"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="600"
          >
            Titik Air Jatuh Sebagai Hujan
          </text>
        </svg>
      );

    case 'infiltrasi':
      return (
        <svg
          viewBox="0 0 360 230"
          className="w-full h-auto rounded-xl bg-gradient-to-b from-sky-100 to-amber-50 border border-teal-200"
          role="img"
          aria-label="Ilustrasi Infiltrasi dan Limpasan: Air meresap ke tanah dan mengalir ke sungai"
        >
          <path d="M0 78 L210 78 L250 112 L360 112 L360 230 L0 230 Z" fill="#92400E" />
          <path d="M0 78 L210 78 L250 112 L360 112 L360 124 L245 124 L205 90 L0 90 Z" fill="#22C55E" />
          <path d="M235 112 L360 112 L360 154 L265 154 Z" fill="#0284C7" />
          <rect x="0" y="158" width="280" height="44" fill="#0EA5E9" opacity="0.75" />
          <g fill="#38BDF8">
            <circle cx="55" cy="112" r="5" />
            <circle cx="55" cy="134" r="5" />
            <circle cx="115" cy="112" r="5" />
            <circle cx="115" cy="134" r="5" />
            <circle cx="170" cy="116" r="5" />
            <circle cx="170" cy="138" r="5" />
          </g>
          <path
            d="M175 64 L228 88 L272 104"
            fill="none"
            stroke="#0284C7"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <polygon points="280,107 268,98 271,111" fill="#0284C7" />
          <text
            x="140"
            y="184"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
          >
            Cadangan Air Tanah (Infiltrasi)
          </text>
          <text
            x="295"
            y="140"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
          >
            Sungai / Laut
          </text>
        </svg>
      );
  }
}

const STAGE_ICONS: Record<CycleStageId, typeof Sun> = {
  evaporasi: Sun,
  transpirasi: Trees,
  kondensasi: Cloud,
  presipitasi: CloudRain,
  infiltrasi: Waves,
};

export default function MateriSection({
  onGoToAnimasi,
  onGoToLatihan,
}: MateriSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentStage = CYCLE_STAGES[selectedIndex];
  const StageIcon = STAGE_ICONS[currentStage.id];

  return (
    <div className="space-y-12 pb-8">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-700">
              <span>IPAS Kelas 5 SD</span>
              <span aria-hidden="true">·</span>
              <span>Topik Siklus Air</span>
              <span aria-hidden="true">·</span>
              <span>5 Tahapan Utama</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 leading-tight [text-wrap:balance]">
              Mengenal Perjalanan Air di Bumi
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Air di bumi tidak pernah habis karena terus berputar dalam sebuah
              lingkaran perjalanan alami yang disebut{' '}
              <strong className="text-slate-900">siklus air (daur air)</strong>.
              Panas matahari membuat air menguap ke langit, membentuk awan, lalu
              turun kembali sebagai hujan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onGoToAnimasi(currentStage.id)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Animasi Siklus</span>
            </button>
            <button
              type="button"
              onClick={onGoToLatihan}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Kerjakan Latihan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-7 pt-6 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-3">
            Pilih tahapan di bawah ini untuk membaca penjelasannya secara berurutan:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {CYCLE_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.id];
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl text-left transition-all cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isSelected
                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-200'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold font-mono-num ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-[11px] font-semibold ${
                        isSelected ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      Tahap {stage.order}
                    </div>
                    <div className="text-sm font-bold truncate">
                      {stage.shortTitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-live="polite"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <StageIllustration stageId={currentStage.id} />
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex items-start gap-3">
              <Lightbulb
                className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm text-slate-700">
                <span className="font-bold text-slate-900 block mb-0.5">
                  Tahukah Kamu?
                </span>
                {currentStage.keyFact}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <StageIcon className="w-4 h-4 text-sky-600" aria-hidden="true" />
                <span>Tahap {currentStage.order} dari 5</span>
                <span aria-hidden="true">·</span>
                <span>{currentStage.subtitle}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {currentStage.title}
              </h2>
            </div>

            <div className="space-y-4 text-slate-700 leading-relaxed">
              <p className="text-base">{currentStage.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Bagaimana Prosesnya?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {currentStage.processDetail}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-amber-950">
                    Contoh Sehari-hari
                  </h3>
                  <p className="text-sm text-amber-900/90 leading-relaxed">
                    {currentStage.everydayExample}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={selectedIndex === 0}
                  onClick={() => setSelectedIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={selectedIndex === CYCLE_STAGES.length - 1}
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      Math.min(CYCLE_STAGES.length - 1, prev + 1)
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <span>Berikutnya</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onGoToAnimasi(currentStage.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                <span>Amati {currentStage.shortTitle} di Animasi</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
            <Droplets className="w-4 h-4" aria-hidden="true" />
            <span>Kepedulian Lingkungan</span>
            <span aria-hidden="true">·</span>
            <span>Air Bersih untuk Kehidupan</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Faktor Ketersediaan &amp; Cara Menjaga Kelestarian Air
          </h2>
          <p className="text-slate-600 text-base">
            Meskipun air terus bersiklus, ketersediaan{' '}
            <strong className="text-slate-900">air bersih</strong> bisa berkurang
            jika lingkungan rusak. Mari kenali penyebab dan cara menjaganya!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <span className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Faktor yang Memengaruhi Ketersediaan Air
                </h3>
                <p className="text-xs text-slate-500">
                  Hal-hal yang membuat cadangan air bersih berkurang
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {WATER_AVAILABILITY_FACTORS.map((item, index) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="font-display text-sm font-bold text-slate-900 mb-1">
                    {index + 1}. {item.title}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <span className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Cara Menjaga Kelestarian Air Bersih
                </h3>
                <p className="text-xs text-slate-500">
                  Kebiasaan baik yang bisa kamu lakukan setiap hari
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {WATER_CONSERVATION_ACTIONS.map((item, index) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200"
                >
                  <div className="font-display text-sm font-bold text-emerald-950 mb-1">
                    {index + 1}. {item.title}
                  </div>
                  <p className="text-sm text-emerald-900/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
