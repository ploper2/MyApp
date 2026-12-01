import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CategoryScreen } from './components/CategoryScreen';
import { ChatScreen } from './components/ChatScreen';
import { HomeMarketScreen } from './components/HomeMarketScreen';
import { MyInhaScreen } from './components/MyInhaScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { UploadScreen } from './components/UploadScreen';
import {
  hydrateSupabaseRow,
  INITIAL_CHAT_THREADS,
  INITIAL_PROFILE,
  SEED_LISTINGS,
} from './data/seedListings';
import {
  fetchSupabaseListings,
  insertSupabaseListing,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
  type InsertListingPayload,
} from './lib/supabase';
import type { ChatThread, MarketListing, StudentProfile, TabId } from './types/market';

void SUPABASE_URL;
void SUPABASE_ANON_KEY;

const LOCAL_LISTINGS_KEY = 'inhatc_market_local_listings_v1';
const FAVORITES_KEY = 'inhatc_market_favorites_v1';

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_PROFILE);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [listings, setListings] = useState<MarketListing[]>(SEED_LISTINGS);
  const [isLoadingListings, setIsLoadingListings] = useState<boolean>(true);
  const [selectedListing, setSelectedListing] = useState<MarketListing | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<(string | number)[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : ['seed-1', 'seed-3'];
    } catch {
      return ['seed-1', 'seed-3'];
    }
  });
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string>(INITIAL_CHAT_THREADS[0].id);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    let cancelled = false;

    async function loadListings() {
      setIsLoadingListings(true);
      const localStored: MarketListing[] = (() => {
        try {
          const raw = localStorage.getItem(LOCAL_LISTINGS_KEY);
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      })();

      const result = await fetchSupabaseListings();
      if (cancelled) return;

      if (result.fromSupabase && result.data.length > 0) {
        const hydrated = result.data.map((row, idx) => hydrateSupabaseRow(row, idx));
        const existingIds = new Set(hydrated.map((item) => String(item.id)));
        const merged = [
          ...hydrated,
          ...localStored.filter((item) => !existingIds.has(String(item.id))),
          ...SEED_LISTINGS.filter((item) => !existingIds.has(String(item.id))),
        ];
        setListings(merged);
      } else {
        setListings([...localStored, ...SEED_LISTINGS]);
      }
      setIsLoadingListings(false);
    }

    loadListings();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleToggleFavorite = (id: string | number) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((fid) => fid !== id) : [...prev, id];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleCompleteOnboarding = (studentId: string) => {
    setProfile((prev) => ({
      ...prev,
      verified: true,
      studentId,
    }));
    setActiveTab('home');
    setSelectedListing(null);
    showToast(`인하공전 학번(${studentId}) 재학생 인증이 완료되었습니다!`);
  };

  const handleCreateListing = async (payload: InsertListingPayload) => {
    const res = await insertSupabaseListing(payload);
    const createdRow: MarketListing = res.row
      ? hydrateSupabaseRow(res.row, 0)
      : {
          id: `local-${Date.now()}`,
          ...payload,
          created_at: new Date().toISOString(),
          departmentTag: payload.urgency_badge || payload.category,
          sellerDeptBadge: `인하공전 ${profile.department} ${profile.admissionYear} 인증`,
          sellerGpa: `${profile.mannerGpa.toFixed(2)} / 4.50`,
          responseTime: '평균 3분 이내 응답',
          originalPriceKrw: Math.round((payload.price_krw * 1.7) / 1000) * 1000,
          description: `${payload.campus_zone}에서 공강 시간에 직거래 가능합니다.`,
          likesCount: 0,
          chatsCount: 0,
          viewsCount: 1,
          timeAgoLabel: '방금 전',
          gallery: payload.image_url ? [payload.image_url] : [],
          isTodayFreeTime: true,
          viewerCount: 1,
        };

    setListings((prev) => [createdRow, ...prev]);

    if (!res.synced) {
      try {
        const raw = localStorage.getItem(LOCAL_LISTINGS_KEY);
        const existing: MarketListing[] = raw ? JSON.parse(raw) : [];
        localStorage.setItem(LOCAL_LISTINGS_KEY, JSON.stringify([createdRow, ...existing]));
      } catch {
        // ignore storage errors
      }
    }

    setSelectedCategory('전체');
    setSelectedListing(null);
    setActiveTab('home');
    showToast(
      res.synced
        ? '물품이 등록되어 학우들에게 알림이 전송되었습니다!'
        : '물품이 마켓 피드에 등록되었습니다!'
    );
  };

  const handleReserveChat = (listing: MarketListing, selectedZone: string) => {
    const existing = chatThreads.find((t) => String(t.listingId) === String(listing.id));
    if (existing) {
      setChatThreads((prev) =>
        prev.map((t) =>
          t.id === existing.id ? { ...t, matchedLocation: selectedZone } : t
        )
      );
      setActiveThreadId(existing.id);
    } else {
      const newThread: ChatThread = {
        id: `thread-${Date.now()}`,
        partnerName: listing.seller_name,
        partnerDept: listing.departmentTag || listing.urgency_badge || '인하공전 학우',
        partnerGpa: '4.48 A+',
        isOnline: true,
        listingId: listing.id,
        listingTitle: listing.title,
        listingPrice: listing.price_krw,
        listingImage: listing.image_url,
        escrowStatus: '안전결제 보관중',
        matchedTimeSlot: '오늘 14:00 ~ 14:40 (4교시 공강)',
        matchedLocation: selectedZone,
        appointmentConfirmed: false,
        messages: [
          {
            id: `sys-${Date.now()}`,
            sender: 'system',
            text: `${selectedZone} 직거래 예약이 요청되었습니다. 공강 시간을 확인해 주세요!`,
            timestamp: '방금 전',
          },
          {
            id: `msg-${Date.now() + 1}`,
            sender: 'other',
            text: `안녕하세요! ${listing.title} 문의 주셨군요. 오늘 공강 시간에 ${selectedZone}에서 뵐 수 있을까요?`,
            timestamp: '방금 전',
          },
        ],
      };
      setChatThreads((prev) => [newThread, ...prev]);
      setActiveThreadId(newThread.id);
    }

    setSelectedListing(null);
    setActiveTab('chat');
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setChatThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              messages: [
                ...thread.messages,
                {
                  id: `me-${Date.now()}`,
                  sender: 'me',
                  text,
                  timestamp: hhmm,
                },
              ],
            }
          : thread
      )
    );
  };

  const handleConfirmAppointment = (threadId: string) => {
    setChatThreads((prev) =>
      prev.map((thread) => {
        if (thread.id !== threadId) return thread;
        const alreadyConfirmed = thread.appointmentConfirmed;
        return {
          ...thread,
          appointmentConfirmed: true,
          escrowStatus: '직거래 약속 확정',
          messages: alreadyConfirmed
            ? thread.messages
            : [
                ...thread.messages,
                {
                  id: `confirm-${Date.now()}`,
                  sender: 'system',
                  text: `${thread.matchedTimeSlot} · ${thread.matchedLocation} 약속이 확정되었습니다. (알림 등록 완료)`,
                  timestamp: '방금 전',
                },
              ],
        };
      })
    );
    showToast('직거래 약속이 확정되어 캘린더 알림이 등록되었습니다');
  };

  const handleUpdateChatStatus = (
    threadId: string,
    status: '안전결제 보관중' | '직거래 약속 확정' | '송금 완료'
  ) => {
    setChatThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, escrowStatus: status } : t))
    );
    showToast(`거래 상태가 '${status}'으로 변경되었습니다`);
  };

  const handleChangeLocation = (threadId: string, newLocation: string) => {
    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              matchedLocation: newLocation,
              messages: [
                ...t.messages,
                {
                  id: `loc-${Date.now()}`,
                  sender: 'system',
                  text: `직거래 희망 장소가 '${newLocation}'으로 변경되었습니다.`,
                  timestamp: '방금 전',
                },
              ],
            }
          : t
      )
    );
  };

  const handleChangeTime = (threadId: string, newTime: string) => {
    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              matchedTimeSlot: newTime,
              messages: [
                ...t.messages,
                {
                  id: `time-${Date.now()}`,
                  sender: 'system',
                  text: `공강 직거래 시간이 '${newTime}'으로 변경되었습니다.`,
                  timestamp: '방금 전',
                },
              ],
            }
          : t
      )
    );
  };

  if (!profile.verified) {
    return (
      <OnboardingScreen
        initialStudentId={profile.studentId}
        onComplete={handleCompleteOnboarding}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setSelectedListing(null);
          setActiveTab(tab);
        }}
        unreadChats={chatThreads.length}
      />

      {toastMessage && (
        <div className="fixed top-16 md:top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg whitespace-nowrap">
          {toastMessage}
        </div>
      )}

      {selectedListing ? (
        <ProductDetailScreen
          listing={selectedListing}
          isFavorite={favoriteIds.includes(selectedListing.id)}
          onBack={() => setSelectedListing(null)}
          onToggleFavorite={handleToggleFavorite}
          onReserveChat={handleReserveChat}
        />
      ) : activeTab === 'home' ? (
        <HomeMarketScreen
          listings={listings}
          isLoading={isLoadingListings}
          favoriteIds={favoriteIds}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onToggleFavorite={handleToggleFavorite}
          onSelectListing={(item) => setSelectedListing(item)}
          onOpenUpload={() => setActiveTab('upload')}
        />
      ) : activeTab === 'category' ? (
        <CategoryScreen
          onPickCategory={(cat) => {
            setSelectedCategory(cat);
            setActiveTab('home');
          }}
        />
      ) : activeTab === 'upload' ? (
        <UploadScreen
          sellerName={profile.nickname}
          defaultDepartment={profile.department}
          onClose={() => setActiveTab('home')}
          onSubmitListing={handleCreateListing}
        />
      ) : activeTab === 'chat' ? (
        <ChatScreen
          threads={chatThreads}
          activeThreadId={activeThreadId}
          onSelectThread={setActiveThreadId}
          onBack={() => setActiveTab('home')}
          onSendMessage={handleSendMessage}
          onConfirmAppointment={handleConfirmAppointment}
          onUpdateStatus={handleUpdateChatStatus}
          onChangeLocation={handleChangeLocation}
          onChangeTime={handleChangeTime}
        />
      ) : (
        <MyInhaScreen
          profile={profile}
          listings={listings}
          favoriteIds={favoriteIds}
          onReverify={() => setProfile((prev) => ({ ...prev, verified: false }))}
          onSelectListing={(item) => setSelectedListing(item)}
          onUpdateProfile={(patch) => setProfile((prev) => ({ ...prev, ...patch }))}
        />
      )}
    </div>
  );
}
