import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Sun,
  CloudRain,
  Thermometer,
  Droplets,
  Info,
} from 'lucide-react';
import { CYCLE_STAGES } from '../data/siklusAirData';
import { AnimationFocusStage } from '../types/learning';

interface AnimasiSectionProps {
  initialFocusStage?: AnimationFocusStage;
}

const STAGE_OPTIONS: { id: AnimationFocusStage; label: string; short: string }[] = [
  { id: 'semua', label: 'Semua Tahap (Siklus Penuh)', short: 'Semua' },
  { id: 'evaporasi', label: '1. Evaporasi (Penguapan Air)', short: 'Evaporasi' },
  { id: 'transpirasi', label: '2. Transpirasi (Tumbuhan)', short: 'Transpirasi' },
  { id: 'kondensasi', label: '3. Kondensasi (Awan)', short: 'Kondensasi' },
  { id: 'presipitasi', label: '4. Presipitasi (Hujan)', short: 'Presipitasi' },
  { id: 'infiltrasi', label: '5. Infiltrasi & Limpasan', short: 'Infiltrasi' },
];

const STAGE_EXPLANATIONS: Record<
  AnimationFocusStage,
  { title: string; badge: string; description: string; observation: string }
> = {
  semua: {
    title: 'Siklus Air Berkelanjutan',
    badge: 'Simulasi Penuh',
    description:
      'Semua proses berjalan berurutan: panas matahari menguapkan air laut dan tumbuhan, uap membentuk awan, hujan turun membasahi pegunungan dan daratan, lalu air meresap ke tanah dan mengalir kembali ke laut.',
    observation:
      'Coba geser Pengatur Panas Matahari atau Curah Hujan untuk melihat bagaimana alam merespons!',
  },
  evaporasi: {
    title: 'Evaporasi (Penguapan Air Laut & Sungai)',
    badge: 'Tahap 1',
    description:
      'Panas sinar matahari menghangatkan permukaan laut dan sungai sehingga air cair berubah menjadi uap air yang ringan dan naik ke langit.',
    observation:
      'Perhatikan titik-titik uap hangat berwarna keemasan yang naik dari permukaan laut dan sungai.',
  },
  transpirasi: {
    title: 'Transpirasi (Penguapan dari Tumbuhan)',
    badge: 'Tahap 2',
    description:
      'Pepohonan menyerap air tanah lewat akar, lalu melepaskan kelebihan uap air melalui pori-pori daun (stomata) ke udara.',
    observation:
      'Perhatikan butiran uap hijau kebiruan yang keluar dari tajuk pepohonan di lereng bukit.',
  },
  kondensasi: {
    title: 'Kondensasi (Pembentukan Awan)',
    badge: 'Tahap 3',
    description:
      'Di langit yang tinggi dan bersuhu dingin, uap air mengembun kembali menjadi titik-titik air sangat kecil yang berkumpul menjadi awan.',
    observation:
      'Perhatikan awan yang berkumpul, menebal, dan berubah kelabu saat titik-titik airnya semakin padat.',
  },
  presipitasi: {
    title: 'Presipitasi (Turunnya Hujan)',
    badge: 'Tahap 4',
    description:
      'Saat titik-titik air di dalam awan menjadi terlalu berat untuk melayang di udara, air jatuh ke permukaan bumi sebagai hujan.',
    observation:
      'Perhatikan awan mendung di atas pegunungan yang menurunkan tetesan hujan menuju daratan dan hutan.',
  },
  infiltrasi: {
    title: 'Infiltrasi & Limpasan (Air Tanah & Aliran Sungai)',
    badge: 'Tahap 5',
    description:
      'Sebagian air hujan meresap melalui pori-pori tanah dan akar pohon menjadi cadangan air tanah (infiltrasi). Sebagian lagi mengalir di permukaan sungai kembali ke laut (limpasan/runoff).',
    observation:
      'Perhatikan tetesan biru yang meresap ke lapisan akuifer di bawah tanah dan panah aliran air di sungai.',
  },
};

export default function AnimasiSection({
  initialFocusStage = 'semua',
}: AnimasiSectionProps) {
  const [focusStage, setFocusStage] =
    useState<AnimationFocusStage>(initialFocusStage);
  const [isPlaying, setIsPlaying] = useState(true);
  const [sunHeat, setSunHeat] = useState(70); // 0 - 100
  const [rainfall, setRainfall] = useState(65); // 0 - 100
  const [elapsed, setElapsed] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    setFocusStage(initialFocusStage);
  }, [initialFocusStage]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!isPlaying || prefersReducedMotion) {
      lastTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTimeRef.current !== null) {
        const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
        setElapsed((prev) => (prev + dt) % 1000);
      }
      lastTimeRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPlaying]);

  const handleReset = () => {
    setFocusStage('semua');
    setSunHeat(70);
    setRainfall(65);
    setElapsed(0);
    setIsPlaying(true);
  };

  // Derived educational values
  const temperatureC = Math.round(20 + (sunHeat / 100) * 22);
  const rainfallMm = Math.round(rainfall);

  const heatLabel =
    sunHeat < 35 ? 'Sejuk' : sunHeat < 70 ? 'Hangat' : 'Sangat Terik';
  const rainLabel =
    rainfall === 0
      ? 'Tidak Hujan'
      : rainfall < 35
      ? 'Gerimis Ringan'
      : rainfall < 75
      ? 'Hujan Sedang'
      : 'Hujan Deras';

  // Visual intensity multipliers based on active focus & sliders
  const isEvapActive = focusStage === 'semua' || focusStage === 'evaporasi';
  const isTranspActive = focusStage === 'semua' || focusStage === 'transpirasi';
  const isKondensActive = focusStage === 'semua' || focusStage === 'kondensasi';
  const isPresipActive = focusStage === 'semua' || focusStage === 'presipitasi';
  const isInfilActive = focusStage === 'semua' || focusStage === 'infiltrasi';

  const effectiveSunSpeed = 0.4 + (sunHeat / 100) * 1.4;
  const effectiveRainCount =
    focusStage === 'presipitasi'
      ? Math.max(14, Math.round((rainfall / 100) * 32))
      : Math.round((rainfall / 100) * 28);

  const evapCount =
    focusStage === 'evaporasi'
      ? Math.max(8, Math.round((sunHeat / 100) * 14))
      : Math.round((sunHeat / 100) * 12);

  // Sky color shifts smoothly with rainfall & sun
  const skyDarkness = Math.min(1, rainfall / 115);
  const skyTopColor =
    focusStage === 'presipitasi' || rainfall > 75
      ? '#64748B'
      : rainfall > 40
      ? '#7DD3FC'
      : '#38BDF8';
  const skyBottomColor =
    focusStage === 'presipitasi' || rainfall > 75 ? '#CBD5E1' : '#E0F2FE';

  // Cloud color darkens during Kondensasi/Presipitasi or high rainfall
  const cloudFill =
    focusStage === 'presipitasi' || rainfall > 70
      ? '#64748B'
      : focusStage === 'kondensasi' || rainfall > 40
      ? '#94A3B8'
      : '#FFFFFF';
  const cloudHighlight =
    focusStage === 'presipitasi' || rainfall > 70 ? '#94A3B8' : '#F8FAFC';

  // Sun geometry
  const sunRadius = 26 + (sunHeat / 100) * 14;
  const sunRotation = elapsed * 14;

  // Particle arrays (deterministic seeds)
  const evapParticles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        baseX: 540 + ((i * 27) % 315),
        phase: (i * 0.17) % 1,
        swayOffset: i * 1.4,
      })),
    []
  );

  const transpParticles = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        baseX: 225 + ((i * 29) % 165),
        baseY: 295 + ((i * 11) % 24),
        phase: (i * 0.23) % 1,
      })),
    []
  );

  const rainParticles = useMemo(
    () =>
      Array.from({ length: 32 }, (_, i) => ({
        id: i,
        baseX: 115 + ((i * 19) % 345),
        phase: (i * 0.13) % 1,
        len: 12 + (i % 3) * 4,
      })),
    []
  );

  const infilParticles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        baseX: 110 + i * 33,
        phase: (i * 0.19) % 1,
      })),
    []
  );

  const runoffParticles = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        id: i,
        phase: (i * 0.166) % 1,
      })),
    []
  );

  const activeExplanation = STAGE_EXPLANATIONS[focusStage];
  const aquiferRise = (rainfall / 100) * 14; // water table rises slightly with more rain
  const cloudDrift = Math.sin(elapsed * 0.45) * 14;

  const activeStageMeta = CYCLE_STAGES.find((s) => s.id === focusStage);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
            <span>Laboratorium Virtual IPAS</span>
            <span aria-hidden="true">·</span>
            <span>Animasi Interaktif Siklus Air</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Simulasi Pemandangan Siklus Air
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Klik tahapan proses atau geser pengatur panas matahari dan curah
            hujan untuk mengamati perubahan yang terjadi di alam.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Jeda</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Putar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive SVG Stage */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3">
          <div className="relative overflow-hidden rounded-xl border border-slate-200">
            <svg
              viewBox="0 0 900 540"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Animasi Interaktif Pemandangan Alam Siklus Air"
            >
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={skyTopColor} />
                  <stop offset="100%" stopColor={skyBottomColor} />
                </linearGradient>
                <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#0369A1" />
                </linearGradient>
                <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id="soilTopGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#78350F" />
                  <stop offset="100%" stopColor="#451A03" />
                </linearGradient>
              </defs>

              {/* Sky */}
              <rect x="0" y="0" width="900" height="540" fill="url(#skyGrad)" />

              {/* Subtle warm sun tint when hot */}
              {sunHeat > 55 && skyDarkness < 0.7 && (
                <circle
                  cx="775"
                  cy="88"
                  r={140 + sunHeat}
                  fill="#FDE68A"
                  opacity={((sunHeat - 55) / 100) * 0.45}
                />
              )}

              {/* Sun (Interactive Evaporasi driver) */}
              <g
                transform={`translate(775, 88)`}
                opacity={Math.max(0.35, 1 - skyDarkness * 0.45)}
              >
                <circle
                  r={sunRadius + 14}
                  fill="#FDE047"
                  opacity={0.22 + (sunHeat / 100) * 0.28}
                />
                <g transform={`rotate(${sunRotation})`}>
                  {Array.from({ length: 12 }).map((_, idx) => {
                    const angle = (idx * 30 * Math.PI) / 180;
                    const r1 = sunRadius + 5;
                    const r2 = sunRadius + 13 + (sunHeat / 100) * 10;
                    return (
                      <line
                        key={idx}
                        x1={Math.cos(angle) * r1}
                        y1={Math.sin(angle) * r1}
                        x2={Math.cos(angle) * r2}
                        y2={Math.sin(angle) * r2}
                        stroke="#F59E0B"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>
                <circle
                  r={sunRadius}
                  fill="#FBBF24"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
              </g>

              {/* Mountains (Pegunungan) */}
              <polygon
                points="-20,340 115,155 255,340"
                fill="url(#mountainGrad)"
              />
              <polygon
                points="115,155 152,208 134,205 118,220 96,204 78,210"
                fill="#E2E8F0"
                opacity="0.9"
              />
              <polygon
                points="125,350 265,190 405,350"
                fill="#64748B"
              />
              <polygon
                points="265,190 293,225 276,222 263,234 246,221 236,226"
                fill="#F1F5F9"
                opacity="0.8"
              />

              {/* Rolling Green Land & Forest Slope */}
              <path
                d="M0 325 Q165 295 310 330 Q435 358 535 378 L535 425 L0 425 Z"
                fill="#16A34A"
              />
              <path
                d="M0 342 Q150 322 300 350 Q420 370 535 385 L535 425 L0 425 Z"
                fill="#15803D"
                opacity="0.7"
              />

              {/* Mountain Stream / River flowing into Ocean */}
              <path
                d="M170 250 Q215 292 275 322 Q370 358 515 385 L540 404 Q370 380 255 335 Q195 304 155 262 Z"
                fill="#0EA5E9"
              />

              {/* Sea / Ocean (Laut) */}
              <path
                d={`M490 380 Q560 ${372 + Math.sin(elapsed * 2) * 3} 630 380 T770 380 T910 380 L910 540 L490 540 Z`}
                fill="url(#seaGrad)"
              />
              <path
                d={`M505 415 Q585 ${409 + Math.cos(elapsed * 2.2) * 3} 665 415 T825 415 T910 415`}
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="2.5"
                opacity="0.55"
              />
              <path
                d={`M525 452 Q605 ${446 + Math.sin(elapsed * 1.8) * 3} 685 452 T845 452 T910 452`}
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="2.5"
                opacity="0.4"
              />

              {/* Cross-section Soil & Underground Aquifer (Lapisan Tanah) */}
              <path
                d="M0 400 L490 400 L490 540 L0 540 Z"
                fill="url(#soilTopGrad)"
              />
              {/* Grass Top Border */}
              <rect x="0" y="395" width="490" height="10" fill="#22C55E" />
              {/* Porous Rock Layer */}
              <rect
                x="0"
                y="438"
                width="490"
                height="48"
                fill="#92400E"
                opacity="0.65"
              />
              {/* Soil Pore Pebbles */}
              <g fill="#B45309" opacity="0.65">
                <circle cx="55" cy="455" r="4" />
                <circle cx="115" cy="466" r="5" />
                <circle cx="180" cy="452" r="3.5" />
                <circle cx="245" cy="468" r="4.5" />
                <circle cx="315" cy="456" r="4" />
                <circle cx="385" cy="467" r="5" />
                <circle cx="440" cy="453" r="3.5" />
              </g>
              {/* Underground Aquifer (Air Tanah) */}
              <rect
                x="0"
                y={492 - aquiferRise}
                width="490"
                height={48 + aquiferRise}
                fill="#0284C7"
                opacity="0.88"
              />
              <path
                d={`M0 ${492 - aquiferRise} Q122 ${487 - aquiferRise} 245 ${492 - aquiferRise} T490 ${492 - aquiferRise}`}
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="3"
              />

              {/* Trees (Pepohonan untuk Transpirasi) */}
              {[
                { x: 235, y: 318, scale: 0.95 },
                { x: 292, y: 328, scale: 1.1 },
                { x: 350, y: 342, scale: 0.9 },
                { x: 400, y: 354, scale: 0.85 },
              ].map((tree, idx) => (
                <g
                  key={idx}
                  transform={`translate(${tree.x}, ${tree.y}) scale(${tree.scale})`}
                >
                  <rect
                    x="-6"
                    y="0"
                    width="12"
                    height="36"
                    rx="3"
                    fill="#78350F"
                  />
                  <circle cx="0" cy="-16" r="22" fill="#15803D" />
                  <circle cx="-13" cy="-8" r="15" fill="#16A34A" />
                  <circle cx="13" cy="-8" r="15" fill="#22C55E" />
                </g>
              ))}

              {/* Animated Stage 1: EVAPORASI particles from sea */}
              <g opacity={isEvapActive ? 1 : 0.25}>
                {evapParticles.slice(0, evapCount).map((p) => {
                  const progress = (p.phase + elapsed * 0.22 * effectiveSunSpeed) % 1;
                  const y = 374 - progress * 215;
                  const x = p.baseX + Math.sin(elapsed * 2.5 + p.swayOffset) * 10;
                  const alpha = Math.sin(progress * Math.PI) * (focusStage === 'evaporasi' ? 1 : 0.85);
                  return (
                    <g key={p.id} opacity={alpha}>
                      <circle cx={x} cy={y} r={4.5} fill="#FEF08A" />
                      <circle cx={x} cy={y} r={2.5} fill="#F59E0B" />
                    </g>
                  );
                })}
                {/* Directional vapor guide arrows when focused */}
                {focusStage === 'evaporasi' && (
                  <g
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="3"
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                  >
                    <path d="M590 355 Q580 280 595 205" />
                    <path d="M700 355 Q690 280 705 205" />
                    <path d="M810 355 Q800 280 815 205" />
                  </g>
                )}
              </g>

              {/* Animated Stage 2: TRANSPIRASI particles from trees */}
              <g opacity={isTranspActive ? 1 : 0.22}>
                {transpParticles.map((p) => {
                  const progress = (p.phase + elapsed * 0.2 * effectiveSunSpeed) % 1;
                  const y = p.baseY - progress * 145;
                  const x = p.baseX + Math.cos(elapsed * 2.2 + p.id) * 8;
                  const alpha = Math.sin(progress * Math.PI);
                  return (
                    <g key={p.id} opacity={alpha}>
                      <circle cx={x} cy={y} r={4} fill="#A7F3D0" />
                      <circle cx={x} cy={y} r={2} fill="#059669" />
                    </g>
                  );
                })}
              </g>

              {/* Clouds (KONDENSASI) */}
              <g transform={`translate(${cloudDrift}, 0)`}>
                {/* Right forming white cloud */}
                <g
                  transform="translate(505, 92)"
                  opacity={isKondensActive ? 0.96 : 0.75}
                >
                  <circle cx="0" cy="18" r="28" fill="#FFFFFF" />
                  <circle cx="34" cy="4" r="36" fill="#FFFFFF" />
                  <circle cx="74" cy="14" r="30" fill="#FFFFFF" />
                  <rect
                    x="-2"
                    y="16"
                    width="82"
                    height="30"
                    rx="14"
                    fill="#FFFFFF"
                  />
                </g>

                {/* Main rain cloud over mountains & forest */}
                <g
                  transform={`translate(175, 76) scale(${
                    1 + (rainfall / 100) * 0.16
                  })`}
                  opacity={isKondensActive || isPresipActive ? 1 : 0.85}
                >
                  <circle cx="20" cy="30" r="36" fill={cloudFill} />
                  <circle cx="68" cy="14" r="48" fill={cloudFill} />
                  <circle cx="122" cy="20" r="42" fill={cloudFill} />
                  <circle cx="166" cy="34" r="32" fill={cloudFill} />
                  <rect
                    x="12"
                    y="28"
                    width="158"
                    height="40"
                    rx="18"
                    fill={cloudFill}
                  />
                  <ellipse
                    cx="78"
                    cy="20"
                    rx="32"
                    ry="16"
                    fill={cloudHighlight}
                    opacity="0.35"
                  />
                </g>

                {/* Condensation droplets visible inside cloud when Kondensasi is active */}
                {focusStage === 'kondensasi' && (
                  <g fill="#0284C7">
                    <circle cx="215" cy="108" r="4.5" />
                    <circle cx="245" cy="96" r="5" />
                    <circle cx="278" cy="106" r="4.5" />
                    <circle cx="305" cy="112" r="4" />
                    <circle cx="535" cy="104" r="4" />
                    <circle cx="565" cy="98" r="4.5" />
                    {/* Wind arrow moving cloud from sea to mountain */}
                    <path
                      d="M475 112 L392 112"
                      stroke="#475569"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <polygon points="382,112 396,104 396,120" fill="#475569" />
                  </g>
                )}
              </g>

              {/* Animated Stage 4: PRESIPITASI (Raindrops) */}
              <g opacity={isPresipActive ? 1 : 0.2}>
                {rainParticles.slice(0, effectiveRainCount).map((r) => {
                  const speed = 0.75 + (rainfall / 100) * 0.9;
                  const progress = (r.phase + elapsed * speed) % 1;
                  const y = 148 + progress * 225;
                  const x = r.baseX + cloudDrift * 0.4 - progress * 14;
                  const alpha = progress < 0.85 ? 0.9 : (1 - progress) * 6;
                  return (
                    <line
                      key={r.id}
                      x1={x}
                      y1={y}
                      x2={x - 4}
                      y2={y + r.len}
                      stroke="#0284C7"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity={alpha}
                    />
                  );
                })}
              </g>

              {/* Animated Stage 5: INFILTRASI (Soil seepage) & LIMPASAN (Runoff) */}
              <g opacity={isInfilActive ? 1 : 0.25}>
                {infilParticles.map((p) => {
                  const progress =
                    (p.phase + elapsed * (0.28 + (rainfall / 100) * 0.2)) % 1;
                  const y = 402 + progress * 92;
                  const alpha = Math.sin(progress * Math.PI);
                  return (
                    <circle
                      key={p.id}
                      cx={p.baseX}
                      cy={y}
                      r={4.2}
                      fill="#38BDF8"
                      opacity={alpha}
                    />
                  );
                })}

                {runoffParticles.map((r) => {
                  const t = (r.phase + elapsed * 0.35) % 1;
                  // Follow river curve from mountain (175,262) -> (330,342) -> sea (515,392)
                  const x = 175 + t * 340;
                  const y = 262 + t * 130 - Math.sin(t * Math.PI) * 14;
                  return (
                    <circle
                      key={r.id}
                      cx={x}
                      cy={y}
                      r={4.5}
                      fill="#E0F2FE"
                      opacity={0.9}
                    />
                  );
                })}
              </g>

              {/* Interactive Stage Hotspot Labels on Scene */}
              {[
                {
                  id: 'evaporasi' as const,
                  x: 695,
                  y: 265,
                  label: 'Evaporasi',
                  bg: '#FEF3C7',
                  border: '#D97706',
                  text: '#92400E',
                },
                {
                  id: 'transpirasi' as const,
                  x: 325,
                  y: 265,
                  label: 'Transpirasi',
                  bg: '#D1FAE5',
                  border: '#059669',
                  text: '#065F46',
                },
                {
                  id: 'kondensasi' as const,
                  x: 425,
                  y: 62,
                  label: 'Kondensasi',
                  bg: '#F1F5F9',
                  border: '#475569',
                  text: '#1E293B',
                },
                {
                  id: 'presipitasi' as const,
                  x: 118,
                  y: 120,
                  label: 'Presipitasi',
                  bg: '#E0F2FE',
                  border: '#0284C7',
                  text: '#075985',
                },
                {
                  id: 'infiltrasi' as const,
                  x: 225,
                  y: 514,
                  label: 'Infiltrasi (Air Tanah)',
                  bg: '#CCFBF1',
                  border: '#0F766E',
                  text: '#115E59',
                },
              ].map((tag) => {
                const isSelected = focusStage === tag.id;
                const width = tag.id === 'infiltrasi' ? 156 : 104;
                return (
                  <g
                    key={tag.id}
                    transform={`translate(${tag.x - width / 2}, ${tag.y - 15})`}
                    onClick={() => setFocusStage(tag.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Sorot tahap ${tag.label}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setFocusStage(tag.id);
                      }
                    }}
                  >
                    <rect
                      width={width}
                      height="30"
                      rx="10"
                      fill={isSelected ? tag.border : tag.bg}
                      stroke={tag.border}
                      strokeWidth={isSelected ? '2.5' : '1.5'}
                    />
                    <text
                      x={width / 2}
                      y="19"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill={isSelected ? '#FFFFFF' : tag.text}
                    >
                      {tag.label}
                    </text>
                  </g>
                );
              })}

              {/* Static Label for Laut & Limpasan */}
              <text
                x="710"
                y="495"
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="#E0F2FE"
              >
                Lautan (Badan Air)
              </text>
              <text
                x="412"
                y="376"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#FFFFFF"
              >
                Limpasan Sungai
              </text>
            </svg>
          </div>

          {/* Live Readout Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-900">
                <Sun className="w-4 h-4 text-amber-600" aria-hidden="true" />
                Suhu &amp; Penguapan
              </span>
              <span className="font-mono-num font-bold text-amber-800">
                {temperatureC}°C · {heatLabel}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold text-sky-900">
                <CloudRain
                  className="w-4 h-4 text-sky-600"
                  aria-hidden="true"
                />
                Intensitas Hujan
              </span>
              <span className="font-mono-num font-bold text-sky-800">
                {rainfallMm} mm · {rainLabel}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold text-teal-900">
                <Droplets
                  className="w-4 h-4 text-teal-600"
                  aria-hidden="true"
                />
                Cadangan Air Tanah
              </span>
              <span className="font-mono-num font-bold text-teal-800">
                {rainfall > 50 ? 'Melimpah' : rainfall > 20 ? 'Cukup' : 'Menurun'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck */}
        <div className="lg:col-span-4 space-y-4">
          {/* Active Stage Explanation Box */}
          <div
            aria-live="polite"
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-sky-700">
                {activeExplanation.badge}
                {activeStageMeta ? ` · ${activeStageMeta.shortTitle}` : ''}
              </span>
              <Info className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
            </div>

            <h2 className="font-display text-lg font-bold text-slate-900">
              {activeExplanation.title}
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed">
              {activeExplanation.description}
            </p>

            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 leading-relaxed">
              <strong className="font-bold">Amati di layar: </strong>
              {activeExplanation.observation}
            </div>
          </div>

          {/* Stage Selector Buttons */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Pilih Tahapan untuk Disorot
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {STAGE_OPTIONS.map((option) => {
                const isSelected = focusStage === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFocusStage(option.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer border ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-200'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Environment Sliders */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Pengatur Kondisi Alam
            </h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <label
                  htmlFor="slider-sun"
                  className="inline-flex items-center gap-1.5 text-slate-700"
                >
                  <Thermometer
                    className="w-4 h-4 text-amber-600"
                    aria-hidden="true"
                  />
                  <span>Panas Matahari</span>
                </label>
                <span className="font-mono-num text-amber-700 font-bold">
                  {sunHeat}% ({temperatureC}°C)
                </span>
              </div>
              <input
                id="slider-sun"
                type="range"
                min={0}
                max={100}
                value={sunHeat}
                onChange={(e) => setSunHeat(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>20°C (Teduh)</span>
                <span>42°C (Terik)</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-semibold">
                <label
                  htmlFor="slider-rain"
                  className="inline-flex items-center gap-1.5 text-slate-700"
                >
                  <CloudRain
                    className="w-4 h-4 text-sky-600"
                    aria-hidden="true"
                  />
                  <span>Curah Hujan</span>
                </label>
                <span className="font-mono-num text-sky-700 font-bold">
                  {rainfallMm} mm
                </span>
              </div>
              <input
                id="slider-rain"
                type="range"
                min={0}
                max={100}
                value={rainfall}
                onChange={(e) => setRainfall(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>0 mm (Cerah)</span>
                <span>100 mm (Deras)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
