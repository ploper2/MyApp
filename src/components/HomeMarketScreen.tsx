import React, { useMemo, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Heart,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { MARKET_CATEGORIES } from '../data/seedListings';
import type { MarketListing } from '../types/market';
import { ListingImage } from './ListingImage';

interface HomeMarketScreenProps {
  listings: MarketListing[];
  isLoading: boolean;
  favoriteIds: (string | number)[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onToggleFavorite: (id: string | number) => void;
  onSelectListing: (listing: MarketListing) => void;
  onOpenUpload: () => void;
}

const CAMPUS_ZONES = [
  '전체 캠퍼스',
  '7호관/종합관',
  '도서관 로비',
  '학생회관',
  '인하대 후문',
];

export const HomeMarketScreen: React.FC<HomeMarketScreenProps> = ({
  listings,
  isLoading,
  favoriteIds,
  selectedCategory,
  onSelectCategory,
  onToggleFavorite,
  onSelectListing,
  onOpenUpload,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyTodayFreeTime, setOnlyTodayFreeTime] = useState(true);
  const [onlyZone7AndMain, setOnlyZone7AndMain] = useState(false);
  const [selectedCampusScope, setSelectedCampusScope] = useState('전체 캠퍼스');
  const [showZoneDropdown, setShowZoneDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      if (selectedCategory !== '전체' && !item.category.includes(selectedCategory)) {
        return false;
      }
      if (onlyZone7AndMain) {
        const z = item.campus_zone;
        if (!z.includes('7호관') && !z.includes('종합관')) return false;
      }
      if (selectedCampusScope !== '전체 캠퍼스') {
        const keyword = selectedCampusScope.split('/')[0];
        if (!item.campus_zone.includes(keyword)) return false;
      }
      if (onlyTodayFreeTime && item.isTodayFreeTime === false) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay =
          `${item.title} ${item.category} ${item.campus_zone} ${item.seller_name} ${item.urgency_badge ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    listings,
    selectedCategory,
    onlyZone7AndMain,
    selectedCampusScope,
    onlyTodayFreeTime,
    searchQuery,
  ]);

  const notifications = [
    {
      id: 'n1',
      title: '공강 직거래 매칭 알림',
      body: '하늘날자님과 화요일 12:15 학생회관 앞 직거래 약속이 확정되었습니다.',
      time: '방금 전',
    },
    {
      id: 'n2',
      title: '항공기계과/컴정보 인기 매물',
      body: '찜한 실습 공구세트 가격이 동종 평균보다 40% 저렴합니다.',
      time: '18분 전',
    },
    {
      id: 'n3',
      title: '재학생 인증 완료',
      body: '2026-2학기 인하공전 포털 학사 연동 인증이 정상 유지 중입니다.',
      time: '오늘',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-24 md:pb-12">
      {/* Mobile Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100 md:static md:bg-transparent md:border-none">
        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-3 pb-2.5 flex items-center justify-between">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowZoneDropdown((v) => !v)}
              className="flex items-center gap-1.5 text-[18px] font-extrabold tracking-tight text-slate-900 min-h-[44px] cursor-pointer"
            >
              <span>
                {selectedCampusScope === '전체 캠퍼스'
                  ? '인하공전 캠퍼스(미추홀구)'
                  : `인하공전 · ${selectedCampusScope}`}
              </span>
              <ChevronDown className="w-4 h-4 text-slate-600" />
            </button>

            {showZoneDropdown && (
              <div className="absolute left-0 top-12 w-56 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50">
                {CAMPUS_ZONES.map((zone) => (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => {
                      setSelectedCampusScope(zone);
                      setShowZoneDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      selectedCampusScope === zone
                        ? 'bg-[#EEF2FF] text-[#4F46E5] font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {zone}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="검색창 포커스"
              onClick={() => searchInputRef.current?.focus()}
              className="w-11 h-11 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
            <div className="relative">
              <button
                type="button"
                aria-label="캠퍼스 알림"
                onClick={() => setShowNotifications((v) => !v)}
                className="relative w-11 h-11 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#D93D12] ring-2 ring-white" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">캠퍼스 알림</span>
                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {notifications.map((n) => (
                      <div key={n.id} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-800">{n.title}</span>
                          <span className="text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-3">
          <div className="flex items-center h-11 px-4 rounded-2xl bg-[#F3F4F6] md:bg-white md:border md:border-slate-200 focus-within:ring-2 focus-within:ring-[#4F46E5]/20 transition-all">
            <Search className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="학과 교재, 실습복, 공학계산기 검색"
              className="w-full bg-transparent text-[13.5px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-slate-600 ml-2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 pt-3 space-y-4">
        {/* Purple Promo Banner */}
        <button
          type="button"
          onClick={() => onSelectCategory('실습 기자재/공구')}
          className="w-full text-left rounded-2xl p-4 sm:p-5 text-white shadow-sm bg-gradient-to-r from-[#5B43F5] to-[#7C3AED] hover:brightness-105 transition-all cursor-pointer flex items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold text-indigo-100">
              항공기계과 1학년 주목! 🛠️
            </p>
            <p className="text-[15px] sm:text-[17px] font-extrabold leading-snug">
              이번 학기 학우 74%가 중고 실습키트로 15만원 절약했어요
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white/15 text-xs font-bold whitespace-nowrap shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            실습키트 보기
          </span>
        </button>

        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {MARKET_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`h-9 px-3.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#4F46E5] text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200/80 hover:border-slate-300'
                }`}
              >
                {cat.emoji && <span>{cat.emoji}</span>}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Filter Chips */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setOnlyTodayFreeTime((v) => !v)}
            className={`h-8 px-3 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer inline-flex items-center gap-1 ${
              onlyTodayFreeTime
                ? 'bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-[#4F46E5]/30'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            오늘 공강 거래 가능
          </button>

          <button
            type="button"
            onClick={() => setOnlyZone7AndMain((v) => !v)}
            className={`h-8 px-3 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer inline-flex items-center gap-1 ${
              onlyZone7AndMain
                ? 'bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-[#4F46E5]/30'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#D93D12]" />
            7호관/종합관 앞
          </button>

          {(onlyTodayFreeTime || onlyZone7AndMain || selectedCategory !== '전체' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setOnlyTodayFreeTime(false);
                setOnlyZone7AndMain(false);
                onSelectCategory('전체');
                setSelectedCampusScope('전체 캠퍼스');
                setSearchQuery('');
              }}
              className="h-8 px-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              필터 초기화
            </button>
          )}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-2xl bg-white border border-slate-100 overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-slate-200" />
                <div className="p-3 space-y-2">
                  <div className="h-4 w-20 bg-slate-200 rounded" />
                  <div className="h-4 w-full bg-slate-200 rounded" />
                  <div className="h-5 w-24 bg-slate-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-3">
            <p className="text-base font-bold text-slate-800">
              조건에 맞는 캠퍼스 물품이 없어요
            </p>
            <p className="text-xs text-slate-500">
              필터를 해제하거나 학우들에게 필요한 첫 물품을 등록해 보세요.
            </p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setOnlyTodayFreeTime(false);
                  setOnlyZone7AndMain(false);
                  onSelectCategory('전체');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                전체 매물 보기
              </button>
              <button
                type="button"
                onClick={onOpenUpload}
                className="px-4 py-2 rounded-xl bg-[#D93D12] text-xs font-bold text-white hover:bg-[#C2340E] cursor-pointer"
              >
                물품 등록하기
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredListings.map((item) => {
              const isFav = favoriteIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectListing(item)}
                  className="group rounded-2xl bg-white border border-slate-200/70 overflow-hidden shadow-2xs hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <ListingImage
                      src={item.image_url}
                      alt={item.title}
                      category={item.category}
                      className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <button
                      type="button"
                      aria-label={isFav ? '찜 해제' : '찜하기'}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.id);
                      }}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs shadow-xs flex items-center justify-center text-slate-500 hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#D93D12] text-[#D93D12]' : 'text-slate-500'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                    <div className="space-y-1.5">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold truncate max-w-full">
                        {item.urgency_badge || item.departmentTag || item.category}
                      </span>

                      <h2 className="text-[13.5px] font-bold text-slate-900 leading-snug line-clamp-2">
                        {item.title}
                      </h2>

                      <p className="text-[15.5px] font-extrabold text-slate-900 tabular-nums">
                        {item.price_krw.toLocaleString('ko-KR')}원
                      </p>
                    </div>

                    <div className="pt-1 space-y-1">
                      <div className="flex items-center justify-between text-[11.5px] gap-1">
                        <span className="font-semibold text-[#4F46E5] truncate">
                          {item.campus_zone}
                        </span>
                        <span
                          className={`shrink-0 font-medium ${
                            item.timeAgoLabel === '방금 전'
                              ? 'text-[#D93D12]'
                              : 'text-slate-400'
                          }`}
                        >
                          {item.timeAgoLabel || '방금 전'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-slate-400 tabular-nums">
                        <span className="inline-flex items-center gap-0.5">
                          <Heart className="w-3 h-3 fill-[#D93D12] text-[#D93D12]" />
                          {item.likesCount + (isFav ? 1 : 0)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-0.5">
                          <MessageCircle className="w-3 h-3 text-slate-400" />
                          {item.chatsCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
