import React from 'react';
import { Home, LayoutGrid, MessageSquare, PlusCircle, ShieldCheck, User } from 'lucide-react';
import type { TabId } from '../types/market';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadChats?: number;
}

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'category', label: '카테고리', icon: LayoutGrid },
  { id: 'upload', label: '물품등록', icon: PlusCircle },
  { id: 'chat', label: '채팅', icon: MessageSquare },
  { id: 'my', label: '내 정보', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  unreadChats = 0,
}) => {
  return (
    <>
      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="하단 메뉴"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 pb-safe"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative flex flex-col items-center justify-center min-h-[44px] transition-colors cursor-pointer ${
                  isActive ? 'text-[#4F46E5]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-[22px] h-[22px] ${
                      isActive ? 'stroke-[2.3]' : 'stroke-[1.8]'
                    }`}
                  />
                  {item.id === 'chat' && unreadChats > 0 && (
                    <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#D93D12] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                      {unreadChats}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] mt-1 tracking-tight whitespace-nowrap shrink-0 ${
                    isActive ? 'font-bold text-[#4F46E5]' : 'font-medium text-slate-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Top Navigation Bar */}
      <header className="hidden md:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#4F46E5] flex items-center justify-center text-white shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              인하공전 마켓
            </span>
          </button>

          <nav className="flex items-center gap-7 text-sm font-medium text-slate-600">
            {NAV_ITEMS.filter((item) => item.id !== 'upload').map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#4F46E5] font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {item.id === 'chat' && unreadChats > 0 && (
                    <span className="ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#D93D12] text-white text-[10px] font-bold tabular-nums">
                      {unreadChats}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4F46E5] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('upload')}
              className="px-4 py-2 rounded-xl bg-[#D93D12] hover:bg-[#C2340E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              물품 등록하기
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
