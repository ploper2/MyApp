import React, { useState } from 'react';
import {
  ChevronLeft,
  Flame,
  Heart,
  MapPin,
  Share2,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { CAMPUS_SAFE_ZONES } from '../data/seedListings';
import type { MarketListing } from '../types/market';
import { ListingImage } from './ListingImage';

interface ProductDetailScreenProps {
  listing: MarketListing;
  isFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: (id: string | number) => void;
  onReserveChat: (listing: MarketListing, selectedZone: string) => void;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  listing,
  isFavorite,
  onBack,
  onToggleFavorite,
  onReserveChat,
}) => {
  const images =
    listing.gallery && listing.gallery.length > 0
      ? listing.gallery
      : listing.image_url
      ? [listing.image_url]
      : [];
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedZone, setSelectedZone] = useState(CAMPUS_SAFE_ZONES[0]);
  const [shareToast, setShareToast] = useState(false);

  const originalPrice =
    listing.originalPriceKrw && listing.originalPriceKrw > listing.price_krw
      ? listing.originalPriceKrw
      : Math.round((listing.price_krw * 1.8) / 1000) * 1000;
  const discountPct = Math.max(
    10,
    Math.round(((originalPrice - listing.price_krw) / originalPrice) * 100)
  );

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2500);
  };

  const totalSlides = Math.max(images.length, 1);

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-36 md:pb-24">
      {/* Top Overlay Navigation (Mobile) / Breadcrumb Bar (Desktop) */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-sm font-bold text-slate-800 truncate max-w-[200px] sm:max-w-md">
            {listing.title}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              aria-label="공유하기"
              className="w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(listing.id)}
              aria-label="찜하기"
              className="w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavorite ? 'fill-[#D93D12] text-[#D93D12]' : 'text-slate-700'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {shareToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg">
          상품 링크가 클립보드에 복사되었습니다
        </div>
      )}

      <main className="max-w-5xl mx-auto md:px-6 md:pt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left: Product Image Carousel */}
        <div className="md:col-span-6">
          <div className="relative aspect-[4/3] bg-slate-100 md:rounded-2xl overflow-hidden">
            <ListingImage
              src={images[activeSlide] ?? listing.image_url}
              alt={listing.title}
              category={listing.category}
              className="w-full h-full"
            />
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-bold tabular-nums">
              {activeSlide + 1}/{totalSlides}
            </div>

            {totalSlides > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`사진 ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx ? 'bg-white w-4' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Seller + Details + Safe Zone */}
        <div className="md:col-span-6 px-4 md:px-0 space-y-5">
          {/* Seller Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 border border-indigo-200/60 flex items-center justify-center text-[#4F46E5] font-extrabold text-base shrink-0">
                {listing.seller_name.slice(0, 1)}
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-[15px] font-extrabold text-slate-900 truncate">
                  {listing.seller_name}
                </p>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#4F46E5] text-white text-[11px] font-bold truncate max-w-full">
                  {listing.sellerDeptBadge || `인하공전 ${listing.urgency_badge || '재학생'} 인증`}
                </span>
                <p className="text-[11px] text-slate-400">
                  {listing.responseTime || '평균 5분 이내 응답'}
                </p>
              </div>
            </div>

            <div className="text-right shrink-0 space-y-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-extrabold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#4F46E5] text-[#4F46E5]" />
                {listing.sellerGpa || '4.48 / 4.50'}
              </span>
              <p className="text-[11px] font-medium text-slate-400">매너학점 (A+ 학우)</p>
            </div>
          </div>

          {/* Title, Price & Savings */}
          <div className="space-y-2.5">
            <h1 className="text-[20px] font-extrabold text-slate-900 leading-snug text-balance">
              {listing.title}
            </h1>

            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[24px] font-extrabold text-slate-900 tabular-nums">
                {listing.price_krw.toLocaleString('ko-KR')}원
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#E8F8F0] text-[#0D9458] text-xs font-bold tabular-nums">
                정가 {originalPrice.toLocaleString('ko-KR')}원 대비 {discountPct}% 절약
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 tabular-nums">
              <span>{listing.category}</span>
              <span aria-hidden="true">·</span>
              <span>{listing.timeAgoLabel || '2시간 전'} 등록</span>
              <span aria-hidden="true">·</span>
              <span>조회 {listing.viewsCount}</span>
            </div>

            <p className="text-[14px] text-slate-700 leading-relaxed pt-1">
              {listing.description}
            </p>
          </div>

          {/* Campus Safe Trade Zone Radio List */}
          <div className="space-y-2.5 pt-2">
            <h2 className="text-[14px] font-extrabold text-slate-900">
              캠퍼스 안심 직거래 존 (CCTV 24시간 작동 구역)
            </h2>

            <div className="space-y-2">
              {CAMPUS_SAFE_ZONES.map((zone) => {
                const selected = selectedZone === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setSelectedZone(zone)}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      selected
                        ? 'border-[#4F46E5] bg-[#F5F7FF] text-[#4F46E5]'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[13.5px] font-bold">
                      <MapPin className="w-4 h-4 text-[#D93D12] shrink-0" />
                      <span>{zone}</span>
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#4F46E5]' : 'border-slate-300'
                      }`}
                    >
                      {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Escrow Safety Banner */}
          <div className="rounded-2xl bg-[#ECFDF5] border border-emerald-200/80 p-4 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#0D9458] shrink-0 mt-0.5" />
            <p className="text-[12.5px] leading-relaxed text-[#065F46]">
              <strong className="font-bold">인하 캠퍼스 에스크로:</strong> 현장에서 실물 확인 후
              송금 승인됩니다. 허위 물품 및 노쇼 시 상대방 매너학점 F 강등 조치.
            </p>
          </div>
        </div>
      </main>

      {/* Bottom Sticky Action Area */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80">
        <div className="bg-[#FFF7ED] border-b border-orange-100 py-1.5 px-4 text-center">
          <p className="text-[11.5px] font-bold text-[#C2410C] inline-flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-[#D93D12]" />
            지금 학과 학우 {listing.viewerCount || 3}명이 이 물품을 보고 있어요!
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleFavorite(listing.id)}
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[44px] text-slate-600 cursor-pointer"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-[#D93D12] text-[#D93D12]' : 'text-[#D93D12]'
              }`}
            />
            <span className="text-[11px] font-bold text-slate-600 tabular-nums mt-0.5">
              {listing.likesCount + (isFavorite ? 1 : 0)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onReserveChat(listing, selectedZone)}
            className="flex-1 h-12 rounded-2xl bg-[#D93D12] hover:bg-[#C2340E] active:scale-[0.99] text-white font-bold text-[15px] shadow-sm transition-all cursor-pointer tabular-nums"
          >
            공강 직거래 예약하기 ({listing.price_krw.toLocaleString('ko-KR')}원)
          </button>
        </div>
      </div>
    </div>
  );
};
