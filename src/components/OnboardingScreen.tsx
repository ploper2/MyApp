import React, { useEffect, useState } from 'react';
import { CheckCircle2, Hash, Mail, QrCode, RefreshCw, ShieldCheck, Upload } from 'lucide-react';
import { ONBOARDING_ILLUSTRATION } from '../data/seedListings';

interface OnboardingScreenProps {
  initialStudentId?: string;
  onComplete: (studentId: string, method: 'webmail' | 'qr') => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialStudentId = '202344012',
  onComplete,
}) => {
  const [authTab, setAuthTab] = useState<'webmail' | 'qr'>('webmail');
  const [studentId, setStudentId] = useState(initialStudentId);
  const [authCode, setAuthCode] = useState('482910');
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [codeSentToast, setCodeSentToast] = useState(false);
  const [qrFileName, setQrFileName] = useState<string | null>(null);
  const [qrScanned, setQrScanned] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleResendCode = () => {
    setSecondsLeft(180);
    setCodeSentToast(true);
    setErrorMsg(null);
    setTimeout(() => setCodeSentToast(false), 3000);
  };

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setQrFileName(file.name);
      setQrScanned(true);
      setErrorMsg(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === 'webmail') {
      const cleanedId = studentId.trim();
      if (!cleanedId || cleanedId.length < 5) {
        setErrorMsg('올바른 학번(예: 202344012)을 입력해 주세요.');
        return;
      }
      if (authCode.trim().length !== 6) {
        setErrorMsg('6자리 인증번호를 입력해 주세요.');
        return;
      }
      onComplete(cleanedId, 'webmail');
    } else {
      if (!qrScanned) {
        setQrScanned(true);
      }
      onComplete(studentId.trim() || '202344012', 'qr');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="w-full max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#4F46E5] flex items-center justify-center text-white shadow-xs">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-[18px] font-extrabold tracking-tight text-slate-900">
            인하공전 마켓
          </span>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold whitespace-nowrap shrink-0">
          재학생 전용
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-5 pb-10 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center">
        {/* Left Visual & Pitch */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl overflow-hidden bg-[#EEF5FF] border border-slate-100 shadow-xs aspect-[16/9]">
            <img
              src={ONBOARDING_ILLUSTRATION}
              alt="인하공전 캠퍼스 학우 간 전공서적 직거래 일러스트"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2">
            <h1 className="text-[24px] sm:text-[28px] font-extrabold leading-[1.32] tracking-tight text-slate-900 text-balance">
              오직 인하공전 학우만을 위한
              <br />
              100% 안심 캠퍼스 마켓
            </h1>
            <p className="text-[14px] text-slate-500 font-medium">
              외부인 출입 불가 · 미추홀구 용현동 캠퍼스 직거래
            </p>
          </div>

          <div className="rounded-2xl bg-[#EEF2FF] px-4 py-3 text-center">
            <p className="text-[13.5px] font-bold text-[#4F46E5] tabular-nums">
              현재 재학생 86.4% (5,612명)가 인증 완료!
            </p>
          </div>
        </div>

        {/* Right Verification Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-4">
          {/* Segmented Verification Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#F3F4F6]">
            <button
              type="button"
              onClick={() => {
                setAuthTab('webmail');
                setErrorMsg(null);
              }}
              className={`min-h-[44px] rounded-xl text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap px-2 ${
                authTab === 'webmail'
                  ? 'bg-white text-[#4F46E5] shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              웹메일 인증 (@itc.ac.kr)
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('qr');
                setErrorMsg(null);
              }}
              className={`min-h-[44px] rounded-xl text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap px-2 ${
                authTab === 'qr'
                  ? 'bg-white text-[#4F46E5] shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              모바일 학생증 QR/캡처
            </button>
          </div>

          {authTab === 'webmail' ? (
            <div className="space-y-3.5">
              {/* Student Email Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="inha-student-id" className="text-xs font-semibold text-slate-600">
                    학교 웹메일
                  </label>
                  <button
                    type="button"
                    onClick={handleResendCode}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:underline cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    인증번호 재발송
                  </button>
                </div>
                <div className="flex items-center h-12 px-3.5 rounded-2xl border border-slate-200 bg-white focus-within:border-[#4F46E5] focus-within:ring-2 focus-within:ring-[#4F46E5]/15 transition-all">
                  <Mail className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                  <input
                    id="inha-student-id"
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="학번 입력 (예: 202344012)"
                    className="flex-1 min-w-0 text-[14px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums"
                  />
                  <span className="text-[13.5px] font-medium text-slate-400 ml-2 shrink-0">
                    @itc.ac.kr
                  </span>
                </div>
              </div>

              {/* 6-Digit Auth Code Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="inha-auth-code" className="text-xs font-semibold text-slate-600">
                    인증번호
                  </label>
                  {codeSentToast && (
                    <span className="text-xs font-semibold text-emerald-600">
                      웹메일로 인증번호가 발송되었습니다
                    </span>
                  )}
                </div>
                <div className="flex items-center h-12 px-3.5 rounded-2xl border border-slate-200 bg-white focus-within:border-[#4F46E5] focus-within:ring-2 focus-within:ring-[#4F46E5]/15 transition-all">
                  <Hash className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                  <input
                    id="inha-auth-code"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={authCode}
                    onChange={(e) => setAuthCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="6자리 인증번호 입력"
                    className="flex-1 min-w-0 text-[14px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none tracking-widest tabular-nums"
                  />
                  <span className="px-2.5 py-1 rounded-full bg-[#FDECEC] text-[#D93D12] text-xs font-bold tabular-nums shrink-0">
                    {formatTimer(secondsLeft)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-indigo-200 bg-[#F8FAFF] p-5 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] mx-auto flex items-center justify-center">
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  인하공전 모바일 학생증 QR / 화면 캡처
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  포털 앱 내 모바일 학생증 캡처 이미지를 업로드하거나 즉시 QR 대조를 진행하세요.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  {qrFileName ? qrFileName : '학생증 캡처 선택'}
                  <input type="file" accept="image/*" onChange={handleQrUpload} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setQrScanned(true);
                    setQrFileName('InhaTC_ID_202344012.png');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EEF2FF] text-xs font-bold text-[#4F46E5] hover:bg-indigo-100 cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  테스트 QR 스캔 시뮬레이션
                </button>
              </div>
              {qrScanned && (
                <p className="text-xs font-semibold text-emerald-600">
                  모바일 학생증 학번 ({studentId || '202344012'}) 확인 완료!
                </p>
              )}
            </div>
          )}

          {errorMsg && (
            <p className="text-xs font-semibold text-red-600 px-1">{errorMsg}</p>
          )}

          {/* Checklist Box */}
          <div className="rounded-2xl border border-slate-200/80 bg-[#F9FAFB] p-4 space-y-2.5">
            <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>선배 족보 직거래</span>
            </div>
            <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>실습 장비 반값 득템</span>
            </div>
            <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>사기 걱정 없는 캠퍼스 직거래</span>
            </div>
          </div>

          {/* Primary CTA */}
          <button
            type="submit"
            className="w-full h-[52px] rounded-2xl bg-[#D93D12] hover:bg-[#C2340E] active:scale-[0.99] text-white font-bold text-[15px] shadow-sm transition-all cursor-pointer"
          >
            인하인 인증하고 시작하기
          </button>

          <p className="text-center text-xs text-slate-400">
            인하공업전문대학 포털 학사 정보와 안전하게 대조 검증됩니다.
          </p>
        </form>
      </main>
    </div>
  );
};
