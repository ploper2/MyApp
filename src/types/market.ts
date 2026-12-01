export type TabId = 'home' | 'category' | 'upload' | 'chat' | 'my';

export interface SupabaseListingRow {
  id: string | number;
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string | null;
  image_url: string | null;
  created_at: string;
}

export interface MarketListing extends SupabaseListingRow {
  departmentTag?: string;
  sellerDeptBadge?: string;
  sellerGpa?: string;
  responseTime?: string;
  originalPriceKrw?: number;
  description?: string;
  likesCount: number;
  chatsCount: number;
  viewsCount: number;
  timeAgoLabel?: string;
  gallery?: string[];
  isTodayFreeTime?: boolean;
  viewerCount?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'other' | 'me' | 'system';
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  partnerName: string;
  partnerDept: string;
  partnerGpa: string;
  isOnline: boolean;
  listingId: string | number;
  listingTitle: string;
  listingPrice: number;
  listingImage: string | null;
  escrowStatus: '안전결제 보관중' | '직거래 약속 확정' | '송금 완료';
  matchedTimeSlot: string;
  matchedLocation: string;
  appointmentConfirmed: boolean;
  messages: ChatMessage[];
}

export interface StudentProfile {
  verified: boolean;
  studentId: string;
  nickname: string;
  department: string;
  admissionYear: string;
  mannerGpa: number;
  preferredZone: string;
  freeSlots: string[];
}
