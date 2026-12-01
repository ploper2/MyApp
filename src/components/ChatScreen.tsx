import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  Clock,
  MapPin,
  MoreVertical,
  Phone,
  Plus,
} from 'lucide-react';
import type { ChatThread } from '../types/market';
import { ListingImage } from './ListingImage';

interface ChatScreenProps {
  threads: ChatThread[];
  activeThreadId: string;
  onSelectThread: (threadId: string) => void;
  onBack: () => void;
  onSendMessage: (threadId: string, text: string) => void;
  onConfirmAppointment: (threadId: string) => void;
  onUpdateStatus: (
    threadId: string,
    status: '안전결제 보관중' | '직거래 약속 확정' | '송금 완료'
  ) => void;
  onChangeLocation: (threadId: string, newLocation: string) => void;
  onChangeTime: (threadId: string, newTime: string) => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  threads,
  activeThreadId,
  onSelectThread,
  onBack,
  onSendMessage,
  onConfirmAppointment,
  onUpdateStatus,
  onChangeLocation,
  onChangeTime,
}) => {
  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];
  const [inputText, setInputText] = useState('');
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showThreadDrawer, setShowThreadDrawer] = useState(false);
  const [showQuickPicker, setShowQuickPicker] = useState<'place' | 'time' | null>(null);
  const [callToast, setCallToast] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages.length]);

  if (!activeThread) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;
    onSendMessage(activeThread.id, trimmed);
    setInputText('');
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex flex-col pb-36 md:pb-20">
      {/* Top Partner Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="뒤로 가기"
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span className="text-[15px] font-extrabold text-slate-900 truncate">
                  {activeThread.partnerName} ({activeThread.partnerDept})
                </span>
              </div>
              <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#4F46E5] text-white text-[10px] font-bold tabular-nums">
                {activeThread.partnerGpa}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="안심번호 통화"
              onClick={() => {
                setCallToast(true);
                setTimeout(() => setCallToast(false), 2500);
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="대화 목록 전환"
              onClick={() => setShowThreadDrawer((v) => !v)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Deal Summary Sub-bar */}
        <div className="border-t border-slate-100 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70 shrink-0">
                <ListingImage
                  src={activeThread.listingImage}
                  alt={activeThread.listingTitle}
                  className="w-full h-full"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-slate-900 truncate">
                  {activeThread.listingTitle}
                </p>
                <p className="text-[13.5px] font-extrabold text-slate-900 tabular-nums">
                  {activeThread.listingPrice.toLocaleString('ko-KR')}원
                </p>
              </div>
            </div>

            <div className="relative shrink-0 text-right">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E8F8F0] text-[#0D9458] text-[11px] font-bold">
                {activeThread.escrowStatus}
              </span>
              <div>
                <button
                  type="button"
                  onClick={() => setShowStatusMenu((v) => !v)}
                  className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-500 hover:text-slate-800 mt-0.5 cursor-pointer"
                >
                  거래 상태 변경
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>

              {showStatusMenu && (
                <div className="absolute right-0 top-12 w-44 rounded-xl bg-white border border-slate-200 shadow-lg py-1 z-40 text-left">
                  {(['안전결제 보관중', '직거래 약속 확정', '송금 완료'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        onUpdateStatus(activeThread.id, st);
                        setShowStatusMenu(false);
                      }}
                      className={`w-full px-3.5 py-2 text-xs font-semibold hover:bg-slate-50 cursor-pointer ${
                        activeThread.escrowStatus === st
                          ? 'text-[#4F46E5] font-bold'
                          : 'text-slate-700'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {callToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg">
          안심번호(0504) 연결은 직거래 약속 30분 전부터 활성화됩니다
        </div>
      )}

      {/* Optional Chat Thread Switcher Drawer */}
      {showThreadDrawer && (
        <div className="max-w-4xl w-full mx-auto px-4 pt-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-3 shadow-sm space-y-2">
            <p className="text-xs font-bold text-slate-500 px-1">진행 중인 캠퍼스 거래 채팅 ({threads.length})</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {threads.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => {
                    onSelectThread(th.id);
                    setShowThreadDrawer(false);
                  }}
                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 cursor-pointer ${
                    th.id === activeThread.id
                      ? 'border-[#4F46E5] bg-[#EEF2FF]/60'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <ListingImage src={th.listingImage} alt={th.listingTitle} className="w-full h-full" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {th.partnerName} · {th.partnerDept}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{th.listingTitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Chat Feed */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 pt-4 space-y-4">
        {/* Free-time Match Widget Card */}
        <div className="rounded-2xl p-4 sm:p-5 text-white bg-gradient-to-br from-[#5B43F5] to-[#7C3AED] shadow-md space-y-3.5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-5 h-5 text-white" />
            </div>
            <div className="space-y-1">
              <p className="text-[15px] font-extrabold leading-snug">
                🎉 양측 학우님의 공강 시간이 매칭되었습니다!
              </p>
              <p className="text-[13px] font-semibold text-indigo-100">
                {activeThread.matchedTimeSlot}
              </p>
              <p className="text-xs text-indigo-100/90 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-300 shrink-0" />
                <span>{activeThread.matchedLocation}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onConfirmAppointment(activeThread.id)}
            className="w-full h-11 rounded-xl bg-[#D93D12] hover:bg-[#C2340E] active:scale-[0.99] text-white font-bold text-[13.5px] transition-all cursor-pointer shadow-xs"
          >
            {activeThread.appointmentConfirmed
              ? '✓ 직거래 약속 확정됨 (시간 다시 확정하기)'
              : '이 시간으로 직거래 약속 확정하기'}
          </button>
        </div>

        {/* Official Campus Safety Notice */}
        <div className="rounded-xl bg-white border border-slate-200/80 px-4 py-2.5 text-center">
          <p className="text-[11.5px] text-slate-500 leading-relaxed">
            인하공전 공식 인증 학우 간의 대화입니다. 도서관, 학관 등 안심 거래 구역을 이용해 주세요.
          </p>
        </div>

        {/* Message List */}
        <div className="space-y-3">
          {activeThread.messages.map((msg) => {
            if (msg.sender === 'system') {
              return (
                <div key={msg.id} className="flex justify-center">
                  <div className="px-4 py-2 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold text-center max-w-md">
                    🤝 {msg.text}
                  </div>
                </div>
              );
            }

            if (msg.sender === 'me') {
              return (
                <div key={msg.id} className="flex justify-end items-end gap-1.5">
                  <span className="text-[10px] text-slate-400 tabular-nums">{msg.timestamp}</span>
                  <div className="max-w-[78%] rounded-2xl rounded-tr-sm bg-[#4F46E5] text-white px-4 py-2.5 text-[13.5px] leading-relaxed shadow-2xs">
                    {msg.text}
                  </div>
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-[#4F46E5] shrink-0 mt-0.5">
                  {activeThread.partnerName.slice(0, 1)}
                </div>
                <div className="flex items-end gap-1.5 max-w-[78%]">
                  <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200/80 text-slate-800 px-4 py-2.5 text-[13.5px] leading-relaxed shadow-2xs">
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-400 tabular-nums shrink-0">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Bottom Quick Action Chips & Message Composer */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 pt-2.5 pb-3 space-y-2.5">
          {showQuickPicker === 'place' && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {[
                '도서관 1층 정문',
                '학생회관 1층 로비 매점 앞',
                '7호관 앞 벤치',
                '종합관 1층 안내데스크',
              ].map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    onChangeLocation(activeThread.id, loc);
                    setShowQuickPicker(null);
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold whitespace-nowrap cursor-pointer"
                >
                  {loc}
                </button>
              ))}
            </div>
          )}

          {showQuickPicker === 'time' && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {[
                '오늘 12:20 (점심 공강)',
                '오늘 15:10 (4교시 후)',
                '내일 13:30 (학생회관)',
              ].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    onChangeTime(activeThread.id, t);
                    setShowQuickPicker(null);
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold whitespace-nowrap cursor-pointer"
                >
                  {t}
                </button>
              ))}
            </div>
          )}

          {/* Quick Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() =>
                setShowQuickPicker((prev) => (prev === 'place' ? null : 'place'))
              }
              className="h-8 px-3 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D93D12]" />
              장소 변경
            </button>
            <button
              type="button"
              onClick={() =>
                setShowQuickPicker((prev) => (prev === 'time' ? null : 'time'))
              }
              className="h-8 px-3 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              시간 변경
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateStatus(activeThread.id, '송금 완료');
                onSendMessage(activeThread.id, '현장 실물 확인 완료하여 에스크로 송금 승인했습니다!');
              }}
              className="h-8 px-3 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              송금 확인
            </button>
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <button
              type="button"
              aria-label="빠른 선택"
              onClick={() =>
                setShowQuickPicker((prev) => (prev === 'place' ? null : 'place'))
              }
              className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 shrink-0 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="메시지를 입력하세요..."
              className="flex-1 h-10 px-4 rounded-full bg-[#F3F4F6] text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            />

            <button
              type="submit"
              aria-label="메시지 전송"
              className="w-10 h-10 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
