import type { ChatThread, MarketListing, StudentProfile, SupabaseListingRow } from '../types/market';

export const ONBOARDING_ILLUSTRATION =
  '/src/assets/images/onboarding_campus_exchange_1796096214549.jpg';

export const IMG_MECH_KIT = '/src/assets/images/item_mech_kit_1796096215388.jpg';
export const IMG_C_BOOK = '/src/assets/images/item_c_book_1796096216166.jpg';
export const IMG_FLIGHT_BLOUSE = '/src/assets/images/item_flight_blouse_1796096216279.jpg';
export const IMG_MINI_FRIDGE = '/src/assets/images/item_mini_fridge_1796096217217.jpg';
export const IMG_FLIGHT_HEELS = '/src/assets/images/item_flight_heels_1796096217482.jpg';

export const CAMPUS_SAFE_ZONES = [
  '1. 도서관 1층 정문 (CCTV 완비)',
  '2. 학생회관 1층 로비 매점 앞',
  '3. 7호관(항공·기계실습동) 앞 벤치',
  '4. 종합관 1층 안내데스크',
  '5. 인하공전 정문 경비실 앞',
];

export const INHA_DEPARTMENTS = [
  '컴퓨터정보과',
  '항공기계과',
  '기계설계과',
  '항공운항과',
  '전기공학과',
  '건축학과',
  '산업디자인과',
  '경영비서과',
];

export const MARKET_CATEGORIES = [
  { id: '전체', label: '전체', emoji: '' },
  { id: '전공서적/족보', label: '전공서적/족보', emoji: '📚' },
  { id: '실습 기자재/공구', label: '실습 기자재/공구', emoji: '🛠️' },
  { id: '자취용품', label: '자취용품', emoji: '🪑' },
  { id: '과잠/실습복', label: '과잠/실습복', emoji: '🧥' },
  { id: '노트북/태블릿', label: '노트북/태블릿', emoji: '💻' },
];

export const SEED_LISTINGS: MarketListing[] = [
  {
    id: 'seed-1',
    title: '항공기계과 실습 공구세트 풀박스',
    price_krw: 45000,
    category: '실습 기자재/공구',
    seller_name: '용현동뚝딱이',
    campus_zone: '7호관 앞 직거래',
    urgency_badge: "항공기계과 '23",
    image_url: IMG_MECH_KIT,
    created_at: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    departmentTag: "항공기계과 '23",
    sellerDeptBadge: '인하공전 항공기계과 23학번 인증',
    sellerGpa: '4.48 / 4.50',
    responseTime: '평균 5분 이내 응답',
    originalPriceKrw: 89000,
    description:
      '1학년 1학기 실습 때만 조심스럽게 사용해서 상태 S급입니다. 기말고사 끝나서 필요 없어져서 후배님께 넘겨요. 오늘 4교시(14시) 공강 때 바로 거래 가능합니다!',
    likesCount: 8,
    chatsCount: 3,
    viewsCount: 142,
    timeAgoLabel: '10분 전',
    gallery: [IMG_MECH_KIT, IMG_C_BOOK],
    isTodayFreeTime: true,
    viewerCount: 3,
  },
  {
    id: 'seed-2',
    title: 'C언어로 쉽게 풀어쓴 자료구조 (필기 깔끔)',
    price_krw: 18000,
    category: '전공서적/족보',
    seller_name: '컴정보선배',
    campus_zone: '도서관 로비',
    urgency_badge: "컴퓨터정보과 '22",
    image_url: IMG_C_BOOK,
    created_at: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    departmentTag: "컴퓨터정보과 '22",
    sellerDeptBadge: '인하공전 컴퓨터정보과 22학번 인증',
    sellerGpa: '4.42 / 4.50',
    responseTime: '평균 3분 이내 응답',
    originalPriceKrw: 32000,
    description:
      '포인터, 연결리스트 단원 인덱스 탭 깔끔하게 붙여두었습니다. 중간/기말 기출 포인트 포스트잇도 같이 드려요. 도서관 1층 정문 앞 바로 직거래 가능합니다.',
    likesCount: 12,
    chatsCount: 5,
    viewsCount: 98,
    timeAgoLabel: '방금 전',
    gallery: [IMG_C_BOOK],
    isTodayFreeTime: true,
    viewerCount: 4,
  },
  {
    id: 'seed-3',
    title: '항공운항과 어피 실습 유니폼 S사이즈',
    price_krw: 25000,
    category: '과잠/실습복',
    seller_name: '하늘날자',
    campus_zone: '학생회관',
    urgency_badge: "항공운항과 '24",
    image_url: IMG_FLIGHT_BLOUSE,
    created_at: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    departmentTag: "항공운항과 '24",
    sellerDeptBadge: '인하공전 항공운항과 24학번 인증',
    sellerGpa: '4.50 / 4.50',
    responseTime: '평균 4분 이내 응답',
    originalPriceKrw: 48000,
    description:
      '어피 실습 수업 3회 착용 후 드라이클리닝 완료했습니다. 얼룩이나 구김 전혀 없고 바로 수업 착용 가능해요. 학생회관 1층 매점 앞 거래 희망합니다.',
    likesCount: 15,
    chatsCount: 7,
    viewsCount: 176,
    timeAgoLabel: '25분 전',
    gallery: [IMG_FLIGHT_BLOUSE, IMG_FLIGHT_HEELS],
    isTodayFreeTime: true,
    viewerCount: 2,
  },
  {
    id: 'seed-4',
    title: '후문 원룸 퇴실 소형 냉장고 (직접 픽업)',
    price_krw: 50000,
    category: '자취용품',
    seller_name: '용현자취왕',
    campus_zone: '인하대 후문',
    urgency_badge: '인하대후문 자취방',
    image_url: IMG_MINI_FRIDGE,
    created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    departmentTag: '인하대후문 자취방',
    sellerDeptBadge: '인하공전 전기공학과 22학번 인증',
    sellerGpa: '4.38 / 4.50',
    responseTime: '평균 10분 이내 응답',
    originalPriceKrw: 149000,
    description:
      '성적우수 기숙사 입사로 원룸 정리하며 내놓습니다. 냉장/냉동 모두 짱짱하고 소음 거의 없어요. 인하대 후문 CU 옆 건물 1층에서 바로 실어가실 분 연락 주세요.',
    likesCount: 20,
    chatsCount: 9,
    viewsCount: 230,
    timeAgoLabel: '1시간 전',
    gallery: [IMG_MINI_FRIDGE],
    isTodayFreeTime: false,
    viewerCount: 5,
  },
  {
    id: 'seed-5',
    title: '기계설계과 필수 실습 키트 + 카시오 공학계산기 FX-570ES',
    price_krw: 32000,
    category: '실습 기자재/공구',
    seller_name: '용현동뚝딱이',
    campus_zone: '7호관/종합관 앞',
    urgency_badge: "기계설계과 '22",
    image_url: IMG_MECH_KIT,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    departmentTag: "기계설계과 '22",
    sellerDeptBadge: '인하공전 기계설계과 22학번 인증',
    sellerGpa: '4.48 / 4.50',
    responseTime: '평균 5분 이내 응답',
    originalPriceKrw: 75000,
    description:
      '1학년 1학기 실습 때만 조심스럽게 사용해서 상태 S급입니다. 기말고사 끝나서 필요 없어져서 후배님께 넘겨요. 오늘 4교시(14시) 공강 때 바로 거래 가능합니다!',
    likesCount: 14,
    chatsCount: 4,
    viewsCount: 142,
    timeAgoLabel: '2시간 전',
    gallery: [IMG_MECH_KIT],
    isTodayFreeTime: true,
    viewerCount: 3,
  },
  {
    id: 'seed-6',
    title: '항공운항과 어피 수제화 235mm (굽 5cm)',
    price_krw: 22000,
    category: '과잠/실습복',
    seller_name: '하늘날자',
    campus_zone: '학생회관 1층 로비',
    urgency_badge: "항공운항과 '23",
    image_url: IMG_FLIGHT_HEELS,
    created_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    departmentTag: "항공운항과 '23",
    sellerDeptBadge: '인하공전 항공운항과 23학번 인증',
    sellerGpa: '4.50 / 4.50',
    responseTime: '평균 3분 이내 응답',
    originalPriceKrw: 55000,
    description:
      '교내 실습실에서만 4번 신어서 바닥 까짐 거의 없고 광택 살아있어요. 발볼 편한 235mm입니다.',
    likesCount: 9,
    chatsCount: 2,
    viewsCount: 84,
    timeAgoLabel: '3시간 전',
    gallery: [IMG_FLIGHT_HEELS, IMG_FLIGHT_BLOUSE],
    isTodayFreeTime: true,
    viewerCount: 2,
  },
];

export function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 3) return '방금 전';
  if (mins < 60) return `${mins}분 전`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}

export function hydrateSupabaseRow(row: SupabaseListingRow, index: number): MarketListing {
  return {
    ...row,
    departmentTag: row.urgency_badge || row.category,
    sellerDeptBadge: `인하공전 ${row.urgency_badge || '재학생'} 인증`,
    sellerGpa: '4.45 / 4.50',
    responseTime: '평균 5분 이내 응답',
    originalPriceKrw: Math.round((row.price_krw * 1.8) / 1000) * 1000,
    description: `${row.campus_zone}에서 직거래 가능한 물품입니다. 인하공전 재학생 인증 판매자가 등록한 캠퍼스 안심 거래 상품입니다.`,
    likesCount: 5 + ((index * 3) % 14),
    chatsCount: 1 + (index % 5),
    viewsCount: 48 + index * 19,
    timeAgoLabel: formatRelativeTime(row.created_at),
    gallery: row.image_url ? [row.image_url] : [],
    isTodayFreeTime:
      (row.urgency_badge ?? '').includes('오늘') ||
      (row.urgency_badge ?? '').includes('공강') ||
      index % 2 === 0,
    viewerCount: 2 + (index % 4),
  };
}

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'thread-1',
    partnerName: '하늘날자',
    partnerDept: "항공운항과 '23",
    partnerGpa: '4.50 A+',
    isOnline: true,
    listingId: 'seed-6',
    listingTitle: '항공운항과 어피 수제화 235mm (굽 5cm)',
    listingPrice: 22000,
    listingImage: IMG_FLIGHT_HEELS,
    escrowStatus: '안전결제 보관중',
    matchedTimeSlot: '11월 25일(화) 12:15 ~ 12:50 (점심시간)',
    matchedLocation: '인하공전 학생회관 1층 무인카페 앞 벤치',
    appointmentConfirmed: true,
    messages: [
      {
        id: 'm1',
        sender: 'other',
        text: '선배님 안녕하세요! 화요일 2교시 수업이 7호관에서 끝나서 바로 학관 갈 수 있어요 :)',
        timestamp: '11:42',
      },
      {
        id: 'm2',
        sender: 'me',
        text: '네 학우님! 저도 3교시가 공강이라 시간 딱 좋네요. 위젯에서 약속 확정 눌렀습니다!',
        timestamp: '11:44',
      },
      {
        id: 'm3',
        sender: 'system',
        text: '11월 25일(화) 12:15 학생회관 앞 약속이 확정되었습니다. (알림 등록 완료)',
        timestamp: '11:44',
      },
    ],
  },
  {
    id: 'thread-2',
    partnerName: '용현동뚝딱이',
    partnerDept: "기계설계과 '22",
    partnerGpa: '4.48 A+',
    isOnline: true,
    listingId: 'seed-5',
    listingTitle: '기계설계과 필수 실습 키트 + 카시오 공학계산기 FX-570ES',
    listingPrice: 32000,
    listingImage: IMG_MECH_KIT,
    escrowStatus: '안전결제 보관중',
    matchedTimeSlot: '오늘(화) 14:00 ~ 14:40 (4교시 공강)',
    matchedLocation: '7호관(항공·기계실습동) 앞 벤치',
    appointmentConfirmed: false,
    messages: [
      {
        id: 'm2-1',
        sender: 'other',
        text: '안녕하세요! 계산기 건전지도 새 걸로 갈아뒀습니다. 오늘 4교시 공강에 7호관 앞 가능하실까요?',
        timestamp: '10:15',
      },
    ],
  },
];

export const INITIAL_PROFILE: StudentProfile = {
  verified: false,
  studentId: '202344012',
  nickname: '인하보라매',
  department: '컴퓨터정보과',
  admissionYear: '23학번',
  mannerGpa: 4.45,
  preferredZone: '7호관/종합관',
  freeSlots: ['월/수 점심시간(12-13시)', '화/목 15시 이후'],
};
