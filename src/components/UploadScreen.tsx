import React, { useRef, useState } from 'react';
import { Camera, Check, ChevronDown, Lightbulb, X } from 'lucide-react';
import {
  IMG_C_BOOK,
  IMG_FLIGHT_BLOUSE,
  IMG_MECH_KIT,
  IMG_MINI_FRIDGE,
  INHA_DEPARTMENTS,
} from '../data/seedListings';
import type { InsertListingPayload } from '../lib/supabase';

interface UploadScreenProps {
  sellerName: string;
  defaultDepartment: string;
  onClose: () => void;
  onSubmitListing: (payload: InsertListingPayload) => Promise<void>;
}

const UPLOAD_CATEGORIES = [
  { id: '전공서적/족보', label: '전공교재', emoji: '📚' },
  { id: '노트북/태블릿', label: '노트북/태블릿', emoji: '💻' },
  { id: '자취용품', label: '자취용품', emoji: '🪑' },
  { id: '과잠/실습복', label: '과잠/실습복', emoji: '🧥' },
  { id: '실습 기자재/공구', label: '실습 기자재/공구', emoji: '🛠️' },
];

const PLACE_OPTIONS = [
  '학생회관 로비',
  '7호관 앞',
  '도서관 정문',
  '인하대 후문 카페거리',
];

const FREE_TIME_OPTIONS = [
  '월/수 점심시간(12-13시)',
  '화/목 15시 이후',
  '협의 가능',
];

const SAMPLE_BY_CATEGORY: Record<string, string> = {
  '전공서적/족보': IMG_C_BOOK,
  '실습 기자재/공구': IMG_MECH_KIT,
  '과잠/실습복': IMG_FLIGHT_BLOUSE,
  '자취용품': IMG_MINI_FRIDGE,
  '노트북/태블릿': IMG_C_BOOK,
};

export const UploadScreen: React.FC<UploadScreenProps> = ({
  sellerName,
  defaultDepartment,
  onClose,
  onSubmitListing,
}) => {
  const [photos, setPhotos] = useState<string[]>([IMG_C_BOOK, IMG_MECH_KIT]);
  const [department, setDepartment] = useState(defaultDepartment || '컴퓨터정보과');
  const [category, setCategory] = useState('전공서적/족보');
  const [title, setTitle] = useState('컴퓨터정보과 1학년 전공 자바 프로그래밍 입문 + 기출족보');
  const [priceText, setPriceText] = useState('15,000');
  const [description, setDescription] = useState('');
  const [selectedPlaces, setSelectedPlaces] = useState<string[]>([
    '학생회관 로비',
    '7호관 앞',
  ]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('월/수 점심시간(12-13시)');
  const [submitting, setSubmitting] = useState(false);
  const [draftToast, setDraftToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files)
      .slice(0, 10 - photos.length)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setPhotos((prev) => (prev.length < 10 ? [...prev, reader.result as string] : prev));
          }
        };
        reader.readAsDataURL(file);
      });
    e.target.value = '';
  };

  const togglePlace = (place: string) => {
    setSelectedPlaces((prev) =>
      prev.includes(place) ? prev.filter((p) => p !== place) : [...prev, place]
    );
  };

  const handlePriceChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (!digits) {
      setPriceText('');
      return;
    }
    setPriceText(Number(digits).toLocaleString('ko-KR'));
  };

  const handleSaveDraft = () => {
    localStorage.setItem(
      'inhatc_listing_draft',
      JSON.stringify({ department, category, title, priceText, description, selectedPlaces })
    );
    setDraftToast(true);
    setTimeout(() => setDraftToast(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(priceText.replace(/\D/g, ''));
    if (!title.trim()) {
      setErrorMsg('물품 제목을 입력해 주세요.');
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setErrorMsg('판매 가격을 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    const primaryPlace = selectedPlaces[0] || '학생회관 로비';
    const imageUrl =
      photos[0]?.startsWith('data:')
        ? SAMPLE_BY_CATEGORY[category] || IMG_C_BOOK
        : photos[0] || SAMPLE_BY_CATEGORY[category] || IMG_C_BOOK;

    const payload: InsertListingPayload = {
      title: title.trim(),
      price_krw: numericPrice,
      category,
      seller_name: sellerName || '인하보라매',
      campus_zone: primaryPlace,
      urgency_badge: `${department} · 오늘 공강`,
      image_url: imageUrl,
    };

    try {
      await onSubmitListing(payload);
    } catch {
      setErrorMsg('등록 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-28 md:pb-16">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <h1 className="text-[16px] font-extrabold text-slate-900">캠퍼스 물품 등록</h1>

          <button
            type="button"
            onClick={handleSaveDraft}
            className="text-sm font-semibold text-slate-500 hover:text-slate-900 min-h-[44px] px-2 cursor-pointer"
          >
            임시저장
          </button>
        </div>
      </header>

      {draftToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg">
          작성 중인 내용이 임시저장되었습니다
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
        {/* Top Tip Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#FFF5F0] to-[#FFF9F5] border border-orange-100 px-4 py-3">
          <p className="text-[13px] font-bold text-[#9A3412] leading-snug">
            후배를 위한 전공 족보/실습도구는 등록 즉시 학과 피드 상단에 노출됩니다! 🎓
          </p>
        </div>

        {/* Photo Upload Row */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-20 h-20 rounded-2xl border border-slate-200 bg-[#F9FAFB] hover:bg-slate-100 flex flex-col items-center justify-center shrink-0 text-slate-500 cursor-pointer"
          >
            <Camera className="w-6 h-6 text-slate-400" />
            <span className="text-xs font-bold mt-1 tabular-nums">{photos.length}/10</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="hidden"
          />

          {photos.map((photo, idx) => (
            <div
              key={`${photo.slice(0, 24)}-${idx}`}
              className="relative w-20 h-20 rounded-2xl border border-slate-200 bg-slate-100 shrink-0 overflow-hidden"
            >
              <img
                src={photo}
                alt={`업로드 사진 ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {idx === 0 && (
                <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-bold">
                  대표
                </span>
              )}
              <button
                type="button"
                aria-label="사진 삭제"
                onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-800/80 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Department Selector */}
        <div className="relative">
          <label htmlFor="upload-dept" className="sr-only">
            학과 선택
          </label>
          <div className="relative flex items-center h-12 px-4 rounded-2xl bg-[#F3F4F6]">
            <span className="text-sm font-bold text-slate-900 mr-1.5">학과 선택:</span>
            <select
              id="upload-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="flex-1 bg-transparent text-sm font-bold text-slate-900 appearance-none focus:outline-none cursor-pointer pr-6"
            >
              {INHA_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {UPLOAD_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`h-9 px-3.5 rounded-full text-[13px] font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#4F46E5] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label htmlFor="upload-title" className="block text-xs font-bold text-slate-500">
            제목
          </label>
          <input
            id="upload-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="학과명, 교재명/실습장비명을 입력해 주세요"
            className="w-full h-12 px-4 rounded-2xl border border-slate-200 text-[14px] font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
          />
        </div>

        {/* Price + Smart Recommendation */}
        <div className="space-y-2">
          <label htmlFor="upload-price" className="block text-xs font-bold text-slate-500">
            판매 가격
          </label>
          <div className="flex items-center h-12 px-4 rounded-2xl border border-slate-200 focus-within:border-[#4F46E5] focus-within:ring-2 focus-within:ring-[#4F46E5]/15">
            <span className="text-base font-extrabold text-slate-900 mr-2">₩</span>
            <input
              id="upload-price"
              type="text"
              inputMode="numeric"
              value={priceText}
              onChange={(e) => handlePriceChange(e.target.value)}
              placeholder="가격을 입력하세요"
              className="flex-1 text-[16px] font-extrabold text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums"
            />
          </div>

          <button
            type="button"
            onClick={() => setPriceText('16,000')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl bg-[#EEF2FF] hover:bg-indigo-100/80 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-[#4F46E5] shrink-0" />
            <span className="text-xs font-bold text-[#4F46E5]">
              인하공전 학우들은 이 책을 평균 16,000원에 거래했어요 (추천가 적용)
            </span>
          </button>
        </div>

        {/* Detailed Description */}
        <div className="space-y-1.5">
          <label htmlFor="upload-desc" className="block text-xs font-bold text-slate-500">
            자세한 설명
          </label>
          <textarea
            id="upload-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="책 밑줄 여부, 실습 장비 작동 상태, 거래 희망하는 교시(시간)를 적어주시면 더 빨리 거래돼요."
            className="w-full p-4 rounded-2xl border border-slate-200 text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15 resize-none leading-relaxed"
          />
        </div>

        {/* Preferred Campus Zones (Multi-Select) */}
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-slate-700">거래 희망 장소 (복수 선택)</p>
          <div className="flex flex-wrap gap-2">
            {PLACE_OPTIONS.map((place) => {
              const active = selectedPlaces.includes(place);
              return (
                <button
                  key={place}
                  type="button"
                  onClick={() => togglePlace(place)}
                  className={`h-9 px-3.5 rounded-full text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1 ${
                    active
                      ? 'bg-[#EEF2FF] text-[#4F46E5] border border-[#4F46E5]'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                  <span>{place}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Free Time Slots */}
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-slate-700">공강 시간대</p>
          <div className="flex flex-wrap gap-2">
            {FREE_TIME_OPTIONS.map((slot) => {
              const active = selectedTimeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTimeSlot(slot)}
                  className={`h-9 px-3.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#EEF2FF] text-[#4F46E5] border border-[#4F46E5]'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        {errorMsg && <p className="text-xs font-bold text-red-600">{errorMsg}</p>}

        {/* Submit CTA */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-[52px] rounded-2xl bg-[#D93D12] hover:bg-[#C2340E] disabled:opacity-60 active:scale-[0.99] text-white font-bold text-[15px] shadow-sm transition-all cursor-pointer"
          >
            {submitting ? '등록 중...' : '등록 완료하고 학우들에게 알리기'}
          </button>
        </div>
      </form>
    </div>
  );
};
