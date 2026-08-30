import React from 'react';

interface SvgDiagramProps {
  type: string;
}

export const SvgDiagram: React.FC<SvgDiagramProps> = ({ type }) => {
  if (type === 'geometry_pythagoras') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 340 190" className="w-full max-w-[320px] h-auto">
          {/* Ground */}
          <line x1="20" y1="150" x2="320" y2="150" stroke="#475569" strokeWidth="3" strokeDasharray="4 2" />
          
          {/* Mast (Vertical Pole) */}
          <line x1="170" y1="150" x2="170" y2="30" stroke="#0F172A" strokeWidth="5" />
          <text x="175" y="90" fill="#0F172A" fontSize="11" fontWeight="bold">Tiang = 24 m</text>
          
          {/* Wire A (Left) */}
          <line x1="170" y1="30" x2="70" y2="150" stroke="#2563EB" strokeWidth="3" />
          <text x="85" y="80" fill="#1D4ED8" fontSize="11" fontWeight="bold">Kawat A = 25 m</text>
          
          {/* Wire B (Right) */}
          <line x1="170" y1="30" x2="270" y2="150" stroke="#059669" strokeWidth="3" />
          <text x="225" y="80" fill="#047857" fontSize="11" fontWeight="bold">Kawat B = 26 m</text>
          
          {/* Stakes & Distances */}
          <circle cx="70" cy="150" r="4" fill="#DC2626" />
          <text x="50" y="168" fill="#64748B" fontSize="10">Pasak A</text>
          <text x="110" y="168" fill="#2563EB" fontSize="11" fontWeight="bold">7 m</text>

          <circle cx="170" cy="150" r="3" fill="#0F172A" />
          <circle cx="270" cy="150" r="4" fill="#DC2626" />
          <text x="260" y="168" fill="#64748B" fontSize="10">Pasak B</text>
          <text x="210" y="168" fill="#059669" fontSize="11" fontWeight="bold">10 m</text>

          {/* Right Angle Marks */}
          <rect x="158" y="138" width="12" height="12" fill="none" stroke="#64748B" strokeWidth="1.5" />
          <rect x="170" y="138" width="12" height="12" fill="none" stroke="#64748B" strokeWidth="1.5" />
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Diagram Geometri: Penambatan Kawat Baja Menara</span>
      </div>
    );
  }

  if (type === 'geometry_parallel_angles') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 320 180" className="w-full max-w-[300px] h-auto">
          {/* Parallel Line 1 (k) */}
          <line x1="30" y1="50" x2="290" y2="50" stroke="#1E293B" strokeWidth="2.5" />
          <text x="295" y="54" fill="#1E293B" fontSize="12" fontWeight="bold">k</text>

          {/* Parallel Line 2 (l) */}
          <line x1="30" y1="130" x2="290" y2="130" stroke="#1E293B" strokeWidth="2.5" />
          <text x="295" y="134" fill="#1E293B" fontSize="12" fontWeight="bold">l</text>

          {/* Transversal Line (m) */}
          <line x1="80" y1="20" x2="240" y2="160" stroke="#DC2626" strokeWidth="2.5" />
          <text x="245" y="165" fill="#DC2626" fontSize="12" fontWeight="bold">m</text>

          {/* Intersection 1 (k & m) */}
          <circle cx="114" cy="50" r="3" fill="#0F172A" />
          <text x="80" y="42" fill="#2563EB" fontSize="11" fontWeight="bold">∠1 = (3x+15)°</text>

          {/* Intersection 2 (l & m) */}
          <circle cx="206" cy="130" r="3" fill="#0F172A" />
          <text x="212" y="148" fill="#059669" fontSize="11" fontWeight="bold">∠7 = (5x-25)°</text>

          {/* Parallel Indicator arrows */}
          <polygon points="170,47 180,50 170,53" fill="#1E293B" />
          <polygon points="170,127 180,130 170,133" fill="#1E293B" />
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Diagram Garis Sejajar k // l Dipotong Transversal m</span>
      </div>
    );
  }

  if (type === 'geometry_shadow_tree') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 340 180" className="w-full max-w-[320px] h-auto">
          {/* Ground */}
          <line x1="20" y1="150" x2="320" y2="150" stroke="#64748B" strokeWidth="2.5" />

          {/* Sun Rays (Dashed yellow/orange) */}
          <line x1="60" y1="20" x2="160" y2="150" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="60" y1="20" x2="310" y2="150" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
          
          {/* Student Figure */}
          <line x1="120" y1="150" x2="120" y2="98" stroke="#2563EB" strokeWidth="3" />
          <circle cx="120" cy="92" r="6" fill="#2563EB" />
          <text x="80" y="125" fill="#1D4ED8" fontSize="10" fontWeight="bold">Siswa: 1,6 m</text>
          
          {/* Student Shadow */}
          <line x1="120" y1="150" x2="160" y2="150" stroke="#1E40AF" strokeWidth="4" />
          <text x="125" y="165" fill="#1E40AF" fontSize="10" fontWeight="bold">Bayangan 2 m</text>

          {/* Tree */}
          <rect x="230" y="50" width="10" height="100" fill="#78350F" />
          <ellipse cx="235" cy="45" rx="30" ry="30" fill="#15803D" />
          <text x="245" y="90" fill="#14532D" fontSize="11" fontWeight="bold">Tinggi Pohon (t)</text>

          {/* Tree Shadow */}
          <line x1="235" y1="150" x2="310" y2="150" stroke="#047857" strokeWidth="4" />
          <text x="240" y="165" fill="#047857" fontSize="10" fontWeight="bold">Bayangan Pohon 15 m</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Skema Kesebangunan Segitiga Berdasarkan Bayangan Sinar Matahari</span>
      </div>
    );
  }

  if (type === 'geometry_prisma') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 280 160" className="w-full max-w-[250px] h-auto">
          {/* Base Triangle (Bottom) */}
          <polygon points="50,130 150,130 50,80" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          
          {/* Top Triangle */}
          <polygon points="50,60 150,60 50,10" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          
          {/* Vertical Edges */}
          <line x1="50" y1="80" x2="50" y2="10" stroke="#1E40AF" strokeWidth="2" />
          <line x1="150" y1="130" x2="150" y2="60" stroke="#1E40AF" strokeWidth="2" />
          <line x1="50" y1="130" x2="50" y2="60" stroke="#1E40AF" strokeWidth="2" strokeDasharray="3 3" />

          {/* Dimension Labels */}
          <text x="90" y="145" fill="#1E293B" fontSize="10" fontWeight="bold">a = 8 cm</text>
          <text x="25" y="110" fill="#1E293B" fontSize="10" fontWeight="bold">b = 6 cm</text>
          <text x="155" y="95" fill="#1E293B" fontSize="10" fontWeight="bold">t = 20 cm</text>
          <text x="110" y="100" fill="#047857" fontSize="10" fontWeight="bold">c = 10 cm</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Model 3D: Prisma Tegak Segitiga Siku-siku</span>
      </div>
    );
  }

  if (type === 'geometry_congruent_triangles') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 320 150" className="w-full max-w-[300px] h-auto">
          {/* Triangle 1 (ABC) */}
          <polygon points="30,120 120,120 80,40" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="20" y="130" fill="#312E81" fontSize="11" fontWeight="bold">A</text>
          <text x="125" y="130" fill="#312E81" fontSize="11" fontWeight="bold">B</text>
          <text x="75" y="32" fill="#312E81" fontSize="11" fontWeight="bold">C</text>
          {/* Side tick marks */}
          <line x1="53" y1="78" x2="57" y2="82" stroke="#DC2626" strokeWidth="2" />
          <line x1="75" y1="117" x2="75" y2="123" stroke="#2563EB" strokeWidth="2" />

          {/* Triangle 2 (PQR) */}
          <polygon points="190,120 280,120 240,40" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="180" y="130" fill="#064E3B" fontSize="11" fontWeight="bold">P</text>
          <text x="285" y="130" fill="#064E3B" fontSize="11" fontWeight="bold">Q</text>
          <text x="235" y="32" fill="#064E3B" fontSize="11" fontWeight="bold">R</text>
          {/* Side tick marks */}
          <line x1="213" y1="78" x2="217" y2="82" stroke="#DC2626" strokeWidth="2" />
          <line x1="235" y1="117" x2="235" y2="123" stroke="#2563EB" strokeWidth="2" />

          {/* Congruence Symbol */}
          <text x="145" y="85" fill="#475569" fontSize="18" fontWeight="bold">≅</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Uji Kekongruenan Dua Segitiga △ABC ≅ △PQR (Sisi-Sudut-Sisi)</span>
      </div>
    );
  }

  if (type === 'geometry_combined_garden') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 320 160" className="w-full max-w-[280px] h-auto">
          {/* Rectangle */}
          <rect x="40" y="40" width="180" height="90" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          <text x="105" y="90" fill="#15803D" fontSize="11" fontWeight="bold">Persegi Panjang</text>
          <text x="110" y="145" fill="#1E293B" fontSize="10" fontWeight="bold">p = 28 m</text>
          <text x="10" y="90" fill="#1E293B" fontSize="10" fontWeight="bold">l = 14 m</text>

          {/* Half circle on the right */}
          <path d="M 220,40 A 45,45 0 0,1 220,130 Z" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2" />
          <text x="230" y="90" fill="#166534" fontSize="10" fontWeight="bold">1/2 Lingkaran</text>
          <text x="225" y="105" fill="#166534" fontSize="9">(d = 14 m)</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Denah Area Taman: Persegi Panjang & Setengah Lingkaran</span>
      </div>
    );
  }

  if (type === 'geometry_pool_tank') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 300 160" className="w-full max-w-[260px] h-auto">
          {/* Balok Front */}
          <rect x="50" y="60" width="160" height="80" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          {/* Balok Top */}
          <polygon points="50,60 100,20 260,20 210,60" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          {/* Balok Right */}
          <polygon points="210,60 260,20 260,100 210,140" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />

          {/* Labels */}
          <text x="110" y="153" fill="#0C4A6E" fontSize="10" fontWeight="bold">Panjang = 2 m</text>
          <text x="240" y="130" fill="#0C4A6E" fontSize="10" fontWeight="bold">Lebar = 1,5 m</text>
          <text x="15" y="105" fill="#0C4A6E" fontSize="10" fontWeight="bold">Tinggi = 1,2 m</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Model 3D: Bak Penampungan Air Bersih Balok</span>
      </div>
    );
  }

  if (type === 'geometry_hemisphere') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 260 150" className="w-full max-w-[220px] h-auto">
          {/* Dome Top Arc */}
          <path d="M 30,110 A 100,100 0 0,1 230,110 Z" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
          {/* Base Ellipse */}
          <ellipse cx="130" cy="110" rx="100" ry="22" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
          
          {/* Radius line */}
          <line x1="130" y1="110" x2="230" y2="110" stroke="#4C1D95" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="130" cy="110" r="3" fill="#4C1D95" />
          <text x="160" y="104" fill="#4C1D95" fontSize="11" fontWeight="bold">r = 3 m</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Struktur Kubah Setengah Bola (Hemisphere)</span>
      </div>
    );
  }

  if (type === 'stat_bar_chart') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 320 170" className="w-full max-w-[300px] h-auto">
          {/* Grid lines */}
          <line x1="40" y1="130" x2="300" y2="130" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="40" y1="100" x2="300" y2="100" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="40" y1="70" x2="300" y2="70" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="40" y1="40" x2="300" y2="40" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 2" />

          {/* Y Axis labels */}
          <text x="25" y="133" fill="#64748B" fontSize="9">0</text>
          <text x="20" y="103" fill="#64748B" fontSize="9">4</text>
          <text x="20" y="73" fill="#64748B" fontSize="9">8</text>
          <text x="15" y="43" fill="#64748B" fontSize="9">12</text>

          {/* Bars */}
          {/* Nilai 60: 4 siswa */}
          <rect x="55" y="100" width="35" height="30" fill="#3B82F6" rx="2" />
          <text x="68" y="93" fill="#1D4ED8" fontSize="10" fontWeight="bold">4</text>
          <text x="63" y="145" fill="#1E293B" fontSize="10" fontWeight="bold">60</text>

          {/* Nilai 70: 8 siswa */}
          <rect x="105" y="70" width="35" height="60" fill="#3B82F6" rx="2" />
          <text x="118" y="63" fill="#1D4ED8" fontSize="10" fontWeight="bold">8</text>
          <text x="113" y="145" fill="#1E293B" fontSize="10" fontWeight="bold">70</text>

          {/* Nilai 80: 10 siswa */}
          <rect x="155" y="55" width="35" height="75" fill="#1D4ED8" rx="2" />
          <text x="165" y="48" fill="#1E3A8A" fontSize="10" fontWeight="bold">10</text>
          <text x="163" y="145" fill="#1E293B" fontSize="10" fontWeight="bold">80</text>

          {/* Nilai 90: 6 siswa */}
          <rect x="205" y="85" width="35" height="45" fill="#3B82F6" rx="2" />
          <text x="218" y="78" fill="#1D4ED8" fontSize="10" fontWeight="bold">6</text>
          <text x="213" y="145" fill="#1E293B" fontSize="10" fontWeight="bold">90</text>

          {/* Nilai 100: 2 siswa */}
          <rect x="255" y="115" width="35" height="15" fill="#3B82F6" rx="2" />
          <text x="268" y="108" fill="#1D4ED8" fontSize="10" fontWeight="bold">2</text>
          <text x="258" y="145" fill="#1E293B" fontSize="10" fontWeight="bold">100</text>

          {/* X-axis title */}
          <text x="140" y="162" fill="#64748B" fontSize="10">Nilai Siswa (Total N = 30)</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Diagram Batang: Distribusi Frekuensi Nilai Asesmen Numerasi</span>
      </div>
    );
  }

  if (type === 'coordinate_grid') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 280 180" className="w-full max-w-[260px] h-auto">
          {/* Axis */}
          <line x1="30" y1="90" x2="250" y2="90" stroke="#64748B" strokeWidth="1.5" />
          <line x1="140" y1="20" x2="140" y2="160" stroke="#64748B" strokeWidth="1.5" />
          <text x="252" y="94" fill="#64748B" fontSize="10">x</text>
          <text x="143" y="25" fill="#64748B" fontSize="10">y</text>
          <text x="130" y="103" fill="#64748B" fontSize="9">O</text>

          {/* Line y = x */}
          <line x1="60" y1="170" x2="220" y2="10" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="225" y="20" fill="#94A3B8" fontSize="9">y = x</text>

          {/* Points */}
          <circle cx="80" cy="40" r="4" fill="#DC2626" />
          <text x="45" y="38" fill="#DC2626" fontSize="10" fontWeight="bold">P(-3, 7)</text>

          <circle cx="210" cy="120" r="4" fill="#2563EB" />
          <text x="215" y="125" fill="#2563EB" fontSize="10" fontWeight="bold">P'(7, -3)</text>

          {/* Reflection connecting line */}
          <line x1="80" y1="40" x2="210" y2="120" stroke="#DC2626" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Grafik Kartesius: Refleksi Titik terhadap Garis y = x</span>
      </div>
    );
  }

  if (type === 'pattern_grid') {
    return (
      <div className="my-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center">
        <svg viewBox="0 0 320 110" className="w-full max-w-[300px] h-auto">
          {/* Pola 1 (1 triangle: 3 sticks) */}
          <polygon points="35,80 65,80 50,45" fill="none" stroke="#D97706" strokeWidth="3" />
          <text x="35" y="100" fill="#92400E" fontSize="10" fontWeight="bold">Pola 1 (3)</text>

          {/* Pola 2 (3 small triangles: 9 sticks) */}
          <polygon points="100,80 160,80 130,25" fill="none" stroke="#D97706" strokeWidth="3" />
          <line x1="130" y1="80" x2="115" y2="52" stroke="#D97706" strokeWidth="3" />
          <line x1="130" y1="80" x2="145" y2="52" stroke="#D97706" strokeWidth="3" />
          <line x1="115" y1="52" x2="145" y2="52" stroke="#D97706" strokeWidth="3" />
          <text x="110" y="100" fill="#92400E" fontSize="10" fontWeight="bold">Pola 2 (9)</text>

          {/* Pola 3 (18 sticks) */}
          <polygon points="195,80 285,80 240,10" fill="none" stroke="#D97706" strokeWidth="3" />
          <line x1="210" y1="56" x2="270" y2="56" stroke="#D97706" strokeWidth="2.5" />
          <line x1="225" y1="33" x2="255" y2="33" stroke="#D97706" strokeWidth="2.5" />
          <text x="215" y="100" fill="#92400E" fontSize="10" fontWeight="bold">Pola 3 (18)</text>
        </svg>
        <span className="text-[11px] text-slate-600 font-medium mt-1">Formasi Pola Korek Api Segitiga Bertingkat: Uₙ = (3/2)n(n + 1)</span>
      </div>
    );
  }

  return null;
};
