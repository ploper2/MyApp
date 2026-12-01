import React, { useState } from 'react';
import {
  Bell,
  Check,
  ChevronRight,
  Clock,
  GraduationCap,
  MapPin,
  MessageSquare,
  Package,
  QrCode,
  Settings,
  ThumbsUp,
  X,
  Zap,
} from 'lucide-react';
import type { MarketListing, StudentProfile } from '../types/market';
import { ListingImage } from './ListingImage';

interface MyInhaScreenProps {
  profile: StudentProfile;
  listings: MarketListing[];
  favoriteIds: (string | number)[];
  onReverify: () => void;
  onSelectListing: (listing: MarketListing) => void;
  onUpdateProfile: (patch: Partial<StudentProfile>) => void;
}

export const MyInhaScreen: React.FC<MyInhaScreenProps> = ({
  profile,
  listings,
  favoriteIds,
  onReverify,
  onSelectListing,
  onUpdateProfile,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'sell' | 'buy' | 'fav'>('sell');
  const [activeModal, setActiveModal] = useState<'qr' | 'settings' | 'route' | 'timetable' | null>(
    null
  );

  const favoriteListings = listings.filter((item) => favoriteIds.includes(item.id));
  const myUploadedListings = listings.filter((item) => item.seller_name === profile.nickname);

  const sellCount = 4 + myUploadedListings.length;
  const buyCount = 12;
  const favCount = Math.max(7, favoriteListings.length);

  const mannerEvaluations = [
    {
      icon: <Clock className="w-4 h-4 text-slate-500" />,
      text: '공강 시간 약속을 칼같이 지켜요',
      count: 54,
    },
    {
      icon: <Package className="w-4 h-4 text-amber-700" />,
      text: '교재/실습 장비 상태가 설명과 같아요',
      count: 42,
    },
    {
      icon: <MessageSquare className="w-4 h-4 text-indigo-500" />,
      text: '학과 후배에게 친절하게 설명해 줘요',
      count: 38,
    },
    {
      icon: <Zap className="w-4 h-4 text-amber-500" />,
      text: '번개처럼 빠른 답장 (평균 3분 이내)',
      count: 29,
    },
  ];

  const routeOptions = ['7호관/종합관', '도서관/학생회관', '본관/정문 경비실', '인하대 후문'];
  const timetableOptions = [
    '월/수 점심시간(12-13시)',
    '화/목 15시 이후',
    '금요일 오전 공강(10-12시)',
  ];

  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-24 md:pb-12">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100 md:static md:bg-transparent md:border-none">
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
          <h1 className="text-[18px] font-extrabold text-slate-900">마이 캠퍼스</h1>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="모바일 학생증 QR"
              onClick={() => setActiveModal('qr')}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <QrCode className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="설정"
              onClick={() => setActiveModal('settings')}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-6 pt-3 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Student ID + Manner GPA */}
        <div className="lg:col-span-5 space-y-4">
          {/* Purple Student ID Card */}
          <div className="rounded-3xl p-5 text-white bg-gradient-to-br from-[#5B43F5] via-[#673DF6] to-[#7C3AED] shadow-md space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-white text-[#4F46E5] text-xs font-extrabold">
                InhaTC Student ID
              </span>
              <span className="text-xs font-medium text-indigo-100">
                인천 미추홀구 용현동 캠퍼스
              </span>
            </div>

            <div className="flex items-center gap-3.5 pt-1">
              <div className="relative w-14 h-14 rounded-full bg-white/95 text-[#4F46E5] flex items-center justify-center font-extrabold text-lg shrink-0">
                {profile.nickname.slice(0, 2)}
                <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-[17px] font-extrabold tracking-tight truncate">
                  {profile.nickname} ({profile.department} {profile.admissionYear})
                </p>
                <p className="text-xs text-indigo-100 mt-0.5">
                  공식 웹메일 인증 재학생 (2026-2학기 유효)
                </p>
              </div>
            </div>
          </div>

          {/* Manner GPA Card */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15px] font-extrabold text-slate-900">
                캠퍼스 매너학점 (Manner GPA)
              </h2>
              <span className="px-2.5 py-1 rounded-full bg-[#FDECEC] text-[#D93D12] text-[11px] font-bold">
                A+ 우수 인하인
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-[30px] font-extrabold text-slate-900">
                {profile.mannerGpa.toFixed(2)}
              </span>
              <span className="text-base font-bold text-slate-400">/ 4.50</span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] via-[#9333EA] to-[#D93D12]"
                style={{ width: `${Math.min(100, (profile.mannerGpa / 4.5) * 100)}%` }}
              />
            </div>

            <p className="text-xs text-slate-400">
              인하공전 거래 학우 중 상위 2%의 신뢰도를 유지하고 있습니다.
            </p>
          </div>
        </div>

        {/* Right Column: Evaluations, Tabs, Campus Settings */}
        <div className="lg:col-span-7 space-y-4">
          {/* Received Manner Evaluations */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <h2 className="text-[15px] font-extrabold text-slate-900">받은 거래 매너 평가</h2>
            <div className="space-y-2">
              {mannerEvaluations.map((ev) => (
                <div
                  key={ev.text}
                  className="rounded-xl bg-[#F8FAFC] px-3.5 py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {ev.icon}
                    <span className="text-[13px] font-semibold text-slate-700 truncate">
                      {ev.text}
                    </span>
                  </div>
                  <span className="text-sm font-extrabold text-[#4F46E5] tabular-nums shrink-0">
                    {ev.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Trade History / Favorites Tabs */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-2xs space-y-4">
            <div className="grid grid-cols-3 p-1 rounded-xl bg-[#F3F4F6]">
              <button
                type="button"
                onClick={() => setActiveSubTab('sell')}
                className={`h-9 rounded-lg text-xs font-bold transition-all cursor-pointer tabular-nums ${
                  activeSubTab === 'sell'
                    ? 'bg-white text-[#4F46E5] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                판매 내역 ({sellCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveSubTab('buy')}
                className={`h-9 rounded-lg text-xs font-bold transition-all cursor-pointer tabular-nums ${
                  activeSubTab === 'buy'
                    ? 'bg-white text-[#4F46E5] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                구매 내역 ({buyCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveSubTab('fav')}
                className={`h-9 rounded-lg text-xs font-bold transition-all cursor-pointer tabular-nums ${
                  activeSubTab === 'fav'
                    ? 'bg-white text-[#4F46E5] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                찜 목록 ({favCount})
              </button>
            </div>

            {activeSubTab === 'sell' && (
              <div className="space-y-3">
                {myUploadedListings.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectListing(item)}
                    className="w-full flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-slate-50 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                        <ListingImage
                          src={item.image_url}
                          alt={item.title}
                          category={item.category}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          판매 중 ({item.price_krw.toLocaleString('ko-KR')}원)
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold shrink-0">
                      판매중
                    </span>
                  </button>
                ))}

                <div className="flex items-center justify-between gap-3 p-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400 shrink-0">
                      교재
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-slate-900 truncate">
                        공업수학 교재 2판
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">거래 완료 (18,000원)</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F8F0] text-[#0D9458] text-[11px] font-bold shrink-0">
                    <ThumbsUp className="w-3 h-3" />
                    최고예요
                  </span>
                </div>
              </div>
            )}

            {activeSubTab === 'buy' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 p-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                      <ListingImage
                        src={listings[0]?.image_url}
                        alt="구매 내역"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        디지털 논리회로 실험 키트
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        7호관 앞 직거래 완료 (24,000원)
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F8F0] text-[#0D9458] text-[11px] font-bold shrink-0">
                    <ThumbsUp className="w-3 h-3" />
                    매너 최고
                  </span>
                </div>
              </div>
            )}

            {activeSubTab === 'fav' && (
              <div className="space-y-2.5">
                {favoriteListings.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">
                    아직 찜한 물품이 없습니다. 마켓에서 하트를 눌러 저장해 보세요.
                  </p>
                ) : (
                  favoriteListings.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectListing(item)}
                      className="w-full flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-slate-50 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                          <ListingImage
                            src={item.image_url}
                            alt={item.title}
                            category={item.category}
                            className="w-full h-full"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                          <p className="text-xs font-bold text-[#4F46E5] tabular-nums">
                            {item.price_krw.toLocaleString('ko-KR')}원 · {item.campus_zone}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Bottom Campus Menu Rows */}
          <div className="rounded-2xl bg-white border border-slate-200/80 divide-y divide-slate-100 overflow-hidden shadow-2xs">
            <button
              type="button"
              onClick={onReverify}
              className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer text-left"
            >
              <span className="flex items-center gap-2.5 text-[14px] font-bold text-slate-800">
                <GraduationCap className="w-4 h-4 text-slate-700" />
                모바일 학생증 재인증 (매 학기 자동 갱신)
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('route')}
              className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer text-left"
            >
              <span className="flex items-center gap-2.5 text-[14px] font-bold text-slate-800">
                <MapPin className="w-4 h-4 text-[#D93D12]" />
                나의 캠퍼스 주 이동 동선 설정 ({profile.preferredZone})
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('timetable')}
              className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer text-left"
            >
              <span className="flex items-center gap-2.5 text-[14px] font-bold text-slate-800">
                <Bell className="w-4 h-4 text-amber-500" />
                공강 시간표 동기화 관리
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          </div>
        </div>
      </main>

      {/* Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                {activeModal === 'qr' && '인하공전 모바일 학생증 QR'}
                {activeModal === 'settings' && '캠퍼스 알림 및 계정 설정'}
                {activeModal === 'route' && '나의 캠퍼스 주 이동 동선'}
                {activeModal === 'timetable' && '공강 시간표 동기화 관리'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeModal === 'qr' && (
              <div className="text-center space-y-3 py-2">
                <div className="w-40 h-40 mx-auto rounded-2xl border-2 border-indigo-100 bg-[#F8FAFF] flex flex-col items-center justify-center">
                  <QrCode className="w-24 h-24 text-[#4F46E5]" />
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {profile.nickname} · 학번 {profile.studentId}
                </p>
                <p className="text-xs text-slate-500">
                  도서관 게이트 및 안심 직거래 현장 대면 인증용 QR 코드입니다.
                </p>
              </div>
            )}

            {activeModal === 'route' && (
              <div className="space-y-2">
                {routeOptions.map((zone) => (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => {
                      onUpdateProfile({ preferredZone: zone });
                      setActiveModal(null);
                    }}
                    className={`w-full px-4 py-3 rounded-xl border text-left text-sm font-bold flex items-center justify-between cursor-pointer ${
                      profile.preferredZone === zone
                        ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    <span>{zone}</span>
                    {profile.preferredZone === zone && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            )}

            {activeModal === 'timetable' && (
              <div className="space-y-2">
                {timetableOptions.map((slot) => {
                  const enabled = profile.freeSlots.includes(slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        const next = enabled
                          ? profile.freeSlots.filter((s) => s !== slot)
                          : [...profile.freeSlots, slot];
                        onUpdateProfile({ freeSlots: next });
                      }}
                      className={`w-full px-4 py-3 rounded-xl border text-left text-sm font-bold flex items-center justify-between cursor-pointer ${
                        enabled
                          ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                          : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      <span>{slot}</span>
                      {enabled && <Check className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>
            )}

            {activeModal === 'settings' && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">닉네임</label>
                  <input
                    type="text"
                    value={profile.nickname}
                    onChange={(e) => onUpdateProfile({ nickname: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-semibold"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="w-full h-11 rounded-xl bg-[#4F46E5] text-white text-sm font-bold cursor-pointer"
                >
                  저장하기
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
