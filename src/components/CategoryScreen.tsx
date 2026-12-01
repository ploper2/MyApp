import React from 'react';
import {
  BookOpen,
  ChevronRight,
  Cpu,
  GraduationCap,
  Laptop,
  MapPin,
  Package,
  Shirt,
  Wrench,
} from 'lucide-react';
import { INHA_DEPARTMENTS, MARKET_CATEGORIES } from '../data/seedListings';

interface CategoryScreenProps {
  onPickCategory: (category: string) => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  '전공서적/족보': <BookOpen className="w-5 h-5 text-[#4F46E5]" />,
  '실습 기자재/공구': <Wrench className="w-5 h-5 text-[#D93D12]" />,
  '자취용품': <Package className="w-5 h-5 text-emerald-600" />,
  '과잠/실습복': <Shirt className="w-5 h-5 text-sky-600" />,
  '노트북/태블릿': <Laptop className="w-5 h-5 text-violet-600" />,
};

export const CategoryScreen: React.FC<CategoryScreenProps> = ({ onPickCategory }) => {
  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100 md:static md:bg-transparent md:border-none">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
          <h1 className="text-[18px] font-extrabold text-slate-900">캠퍼스 카테고리</h1>
          <span className="text-xs font-semibold text-[#4F46E5]">인하공전 8개 학부 연동</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 pt-4 space-y-6">
        {/* Category Grid */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-slate-700">물품 카테고리별 모아보기</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {MARKET_CATEGORIES.filter((c) => c.id !== '전체').map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onPickCategory(cat.id)}
                className="rounded-2xl bg-white border border-slate-200/80 p-4 text-left hover:border-indigo-300 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] flex items-center justify-center">
                  {CATEGORY_ICONS[cat.id] ?? <Cpu className="w-5 h-5 text-slate-600" />}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">{cat.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Department Feed Directory */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-slate-700">학과별 전공교재 · 실습장비 바로가기</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {INHA_DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => onPickCategory('전체')}
                className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 flex items-center justify-between hover:border-indigo-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900">{dept}</p>
                    <p className="text-[11px] text-slate-400">전공서적 · 실습키트</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>
        </section>

        {/* Campus Zone Shortcuts */}
        <section className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#D93D12]" />
            <h2 className="text-sm font-bold text-slate-900">인하공전 주요 직거래 스팟</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#F8FAFF] p-3 border border-indigo-100">
              <p className="font-bold text-slate-800">7호관 · 종합관 로비</p>
              <p className="text-slate-500 mt-0.5">기계·항공·컴퓨터공학 실습장비 최다 거래</p>
            </div>
            <div className="rounded-xl bg-[#F8FAFF] p-3 border border-indigo-100">
              <p className="font-bold text-slate-800">도서관 1층 정문</p>
              <p className="text-slate-500 mt-0.5">전공교재 · 기출족보 · 24시간 CCTV 완비</p>
            </div>
            <div className="rounded-xl bg-[#F8FAFF] p-3 border border-indigo-100">
              <p className="font-bold text-slate-800">학생회관 1층 매점 앞</p>
              <p className="text-slate-500 mt-0.5">점심 공강시간(12-13시) 빠른 직거래 핫스팟</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
