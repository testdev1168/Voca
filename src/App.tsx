import React, { useState, useMemo, useEffect } from 'react';
import { allChapters } from './data/allChapters';
import { QuizQuestion } from './types';
import { Header } from './components/common/Header';
import { UnitDetail } from './components/chapter/UnitDetail';
import { SentenceCard } from './components/study/SentenceCard';
import { QuizSection } from './components/quiz/QuizSection';
import { OverviewView } from './components/chapter/OverviewView';
import { BookmarksView } from './components/chapter/BookmarksView';
import { VocabView } from './components/vocab/VocabView';
import { CurriculumView } from './components/chapter/CurriculumView';
import { SidebarTree } from './components/navigation/SidebarTree';
import { BottomNav } from './components/common/BottomNav';
import { OnboardingModal } from './components/common/OnboardingModal';
import { InstallBanner, BeforeInstallPromptEvent } from './components/common/InstallBanner';
import { useSpeech } from './hooks/useSpeech';
import { useStorage } from './hooks/useStorage';
import { Headphones, Pause, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  // 새로고침해도 마지막 화면 유지: 현재 탭을 localStorage에 저장
  const [currentView, setCurrentView] = useState<'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum'>(() => {
    try {
      const saved = localStorage.getItem('kang_view');
      if (saved && ['study', 'bookmarks', 'overview', 'vocab', 'curriculum'].includes(saved)) {
        return saved as 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum';
      }
    } catch { /* ignore */ }
    return 'curriculum';
  });
  useEffect(() => {
    try { localStorage.setItem('kang_view', currentView); } catch { /* ignore */ }
  }, [currentView]);

  // 커리큘럼에서 '단어 Day N' 클릭 시 단어장 해당 Day로 바로 진입하기 위한 상태
  const [vocabDay, setVocabDay] = useState<number | null>(null);

  const { speak, stop, isPlaying, currentText, rate, setRate, isAutoPlaying, autoPlayIndex, startAutoPlay } = useSpeech();
  const {
    bookmarks,
    completedSentences,
    completedQuizzes,
    wrongQuizzes,
    lastStudy,
    setLastStudy,
    toggleBookmark,
    toggleSentenceComplete,
    markQuizComplete,
    markQuizWrong,
    clearQuizWrong,
    isBookmarked,
    isCompleted,
  } = useStorage();

  // 마지막으로 학습하던 유닛에서 이어서 시작 (localStorage에 저장해 새로고침 후에도 유지)
  const [selectedChapterId, setSelectedChapterId] = useState<string>(() => {
    try {
      return localStorage.getItem('kang_chapter') || lastStudy?.chapterId || 'chapter-01';
    } catch {
      return lastStudy?.chapterId ?? 'chapter-01';
    }
  });
  const [selectedUnitId, setSelectedUnitId] = useState<string>(() => {
    try {
      return localStorage.getItem('kang_unit') || lastStudy?.unitId || 'unit-01';
    } catch {
      return lastStudy?.unitId ?? 'unit-01';
    }
  });

  useEffect(() => {
    try { localStorage.setItem('kang_chapter', selectedChapterId); } catch { /* ignore */ }
  }, [selectedChapterId]);
  useEffect(() => {
    try { localStorage.setItem('kang_unit', selectedUnitId); } catch { /* ignore */ }
  }, [selectedUnitId]);

  // 학습 뷰에 머무는 동안 현재 위치를 '마지막 학습 위치'로 기록
  useEffect(() => {
    if (currentView === 'study') {
      setLastStudy({ chapterId: selectedChapterId, unitId: selectedUnitId });
    }
  }, [currentView, selectedChapterId, selectedUnitId, setLastStudy]);

  // 다크 모드 (저장된 테마 우선, 없으면 OS 설정 따름)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('kang_theme');
      if (saved) return saved === 'dark';
    } catch {
      /* ignore */
    }
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('kang_theme', isDark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [isDark]);

  // 첫 방문 온보딩 모달
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('kang_onboarded');
    } catch {
      return false;
    }
  });
  const closeOnboarding = () => {
    try {
      localStorage.setItem('kang_onboarded', '1');
    } catch {
      /* ignore */
    }
    setShowOnboarding(false);
  };

  // PWA 설치 유도 배너
  const isIOS = /iP(hone|ad|od)/.test(window.navigator.userAgent);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    let dismissed = false;
    try {
      dismissed = !!localStorage.getItem('kang_install_dismissed');
    } catch {
      /* ignore */
    }
    if (isStandalone || dismissed) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstallBanner(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    // beforeinstallprompt를 지원하지 않는 환경(iOS Safari 등)에서는 안내 배너만 노출
    if (isIOS) setShowInstallBanner(true);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, [isIOS]);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    setDeferredPrompt(null);
    setShowInstallBanner(false);
  };

  const dismissInstallBanner = () => {
    try {
      localStorage.setItem('kang_install_dismissed', '1');
    } catch {
      /* ignore */
    }
    setShowInstallBanner(false);
  };

  const currentChapter = useMemo(() => {
    return allChapters.find((c) => c.id === selectedChapterId) || allChapters[0];
  }, [selectedChapterId]);

  // 다른 유닛/챕터로 이동할 때 화면을 맨 위로 올리는 공통 핸들러
  const goToUnit = (chapId: string, unitId: string) => {
    stop();
    setSelectedChapterId(chapId);
    setSelectedUnitId(unitId);
    setCurrentView('study');
    window.scrollTo(0, 0);
  };

  // Current Unit
  const currentUnit = useMemo(() => {
    return currentChapter.units.find((u) => u.id === selectedUnitId) || currentChapter.units[0];
  }, [currentChapter, selectedUnitId]);

  // All sentences across all 14 chapters
  const allSentences = useMemo(() => {
    return allChapters.flatMap((c) => c.units.flatMap((u) => u.sentences));
  }, [allChapters]);

  // 전체 퀴즈 수 (진행률에 문장 + 퀴즈를 함께 반영)
  const totalQuizzes = useMemo(() => {
    return allChapters.reduce((acc, c) => acc + c.units.reduce((a, u) => a + u.quizzes.length, 0), 0);
  }, []);

  // 챕터-유닛을 일렬로 펼친 목록 (이전/다음 유닛 이동용)
  const flatUnits = useMemo(() => {
    return allChapters.flatMap((c) =>
      c.units.map((u) => ({ chapterId: c.id, chapterNumber: c.chapterNumber, unit: u }))
    );
  }, []);

  const currentFlatIndex = useMemo(() => {
    return flatUnits.findIndex((f) => f.chapterId === selectedChapterId && f.unit.id === selectedUnitId);
  }, [flatUnits, selectedChapterId, selectedUnitId]);

  const prevUnit = currentFlatIndex > 0 ? flatUnits[currentFlatIndex - 1] : null;
  const nextUnit = currentFlatIndex >= 0 && currentFlatIndex < flatUnits.length - 1 ? flatUnits[currentFlatIndex + 1] : null;

  // 커리큘럼 '이어서 학습하기' 배너에 표시할 라벨
  const lastStudyLabel = useMemo(() => {
    if (!lastStudy) return null;
    const ch = allChapters.find((c) => c.id === lastStudy.chapterId);
    const un = ch?.units.find((u) => u.id === lastStudy.unitId);
    if (!ch || !un) return null;
    return {
      chapterId: ch.id,
      unitId: un.id,
      label: `CH ${String(ch.chapterNumber).padStart(2, '0')} · U${String(un.unitNumber).padStart(2, '0')} ${un.title}`,
    };
  }, [lastStudy]);

  // 현재 유닛의 예문 완료 수/진행률
  const unitCompletedCount = currentUnit.sentences.filter((s) => completedSentences.includes(s.id)).length;
  const unitProgressPercent = currentUnit.sentences.length > 0
    ? Math.round((unitCompletedCount / currentUnit.sentences.length) * 100)
    : 0;

  // 북마크 복습 모아듣기 핸들러
  const handleToggleAutoPlayBookmarks = () => {
    if (isAutoPlaying) {
      stop();
    } else {
      startAutoPlay(bookmarkedSentenceObjects.map((s) => s.sentence));
    }
  };

  // 오답 노트: 틀린 퀴즈 객체 + 해당 챕터 정보
  const wrongQuizItems = useMemo(() => {
    const items: { quiz: QuizQuestion; chapterId: string }[] = [];
    wrongQuizzes.forEach((qid) => {
      for (const f of flatUnits) {
        const q = f.unit.quizzes.find((qq) => qq.id === qid);
        if (q) {
          items.push({ quiz: q, chapterId: f.chapterId });
          break;
        }
      }
    });
    return items;
  }, [wrongQuizzes, flatUnits]);

  // Bookmarked sentence objects
  const bookmarkedSentenceObjects = useMemo(() => {
    return allSentences.filter((s) => bookmarks.includes(s.id));
  }, [allSentences, bookmarks]);

  // Completed sentence count per unit
  const completedSentencesCount = useMemo(() => {
    const map: Record<string, number> = {};
    allChapters.forEach((c) => {
      c.units.forEach((u) => {
        map[u.id] = u.sentences.filter((s) => completedSentences.includes(s.id)).length;
      });
    });
    return map;
  }, [allChapters, completedSentences]);

  // 유닛 전체 예문 연속 낭독(쉐도잉 플레이어) 핸들러
  const handleToggleAutoPlayUnit = () => {
    if (isAutoPlaying) {
      stop();
    } else {
      const sentenceTexts = currentUnit.sentences.map((s) => s.sentence);
      startAutoPlay(sentenceTexts);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-20 md:pb-6">
      <Header
        currentView={currentView}
        onViewChange={(v) => {
          stop();
          setCurrentView(v);
        }}
        bookmarkCount={bookmarks.length}
        completedCount={completedSentences.length + completedQuizzes.length}
        totalSentences={allSentences.length + totalQuizzes}
        rate={rate}
        onRateChange={setRate}
        isDark={isDark}
        onToggleDark={() => setIsDark((v) => !v)}
        onResumeStudy={lastStudyLabel ? () => goToUnit(lastStudyLabel.chapterId, lastStudyLabel.unitId) : undefined}
        resumeLabel={lastStudyLabel?.label}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6">
        {/* VIEW 0: 2주/4주/8주 길라잡이 커리큘럼 로드맵 */}
        {currentView === 'curriculum' && (
          <CurriculumView
            onSelectUnit={goToUnit}
            lastStudy={lastStudyLabel}
            onShowHelp={() => setShowOnboarding(true)}
            onOpenVocabDay={(dayNumber) => {
              stop();
              setVocabDay(dayNumber);
              setCurrentView('vocab');
              window.scrollTo(0, 0);
            }}
          />
        )}

        {/* VIEW 1: Unit Study with Sidebar Tree */}
        {currentView === 'study' && (
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <SidebarTree
              selectedChapterId={selectedChapterId}
              selectedUnitId={selectedUnitId}
              onSelectUnit={goToUnit}
              completedSentencesCount={completedSentencesCount}
            />

            <div className="flex-1 min-w-0 w-full space-y-6">
              <UnitDetail unit={currentUnit} />

              <div className="space-y-3">
                {/* Section Action Bar with Auto Play */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>핵심 예문 훈련 ({currentUnit.sentences.length}개)</span>
                    </h3>
                    <span className="text-xs text-slate-400 font-medium">
                      (완료: {unitCompletedCount}개 · {unitProgressPercent}%)
                    </span>
                  </div>

                  {/* 쉐도잉 연속 듣기 오디오 컨트롤러 */}
                  <button
                    onClick={handleToggleAutoPlayUnit}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                      isAutoPlaying
                        ? 'bg-rose-600 text-white animate-pulse shadow-rose-200'
                        : 'bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 shadow-indigo-100'
                    }`}
                    title="유닛 내 모든 예문을 원어민 발음으로 연속 재생하며 따라 읽습니다 (1.8초 쉐도잉 간격)"
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span className="whitespace-nowrap">쉐도잉 정지 ({autoPlayIndex + 1}/{currentUnit.sentences.length})</span>
                      </>
                    ) : (
                      <>
                        <Headphones className="w-3.5 h-3.5 text-indigo-600" />
                        <span className="whitespace-nowrap">유닛 전체 연속 낭독 (쉐도잉 모드)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 유닛 내 예문 진행률 바 */}
                <div className="px-1 pb-1">
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-blue-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${unitProgressPercent}%` }}
                    />
                  </div>
                </div>

                {currentUnit.sentences.map((sentence, idx) => (
                  <SentenceCard
                    key={sentence.id}
                    sentence={sentence}
                    isBookmarked={isBookmarked(sentence.id)}
                    isCompleted={isCompleted(sentence.id)}
                    onToggleBookmark={toggleBookmark}
                    onToggleComplete={toggleSentenceComplete}
                    onSpeak={speak}
                    isPlaying={isPlaying}
                    playingText={currentText}
                    isCurrentPlaying={isAutoPlaying && autoPlayIndex === idx}
                  />
                ))}
              </div>

              <QuizSection
                quizzes={currentUnit.quizzes}
                onCompleteQuiz={markQuizComplete}
                onMarkWrong={markQuizWrong}
                onClearWrong={clearQuizWrong}
              />

              {/* 이전/다음 유닛 이동 */}
              <div className="flex items-center justify-between gap-3 pt-1 px-1">
                {prevUnit ? (
                  <button
                    onClick={() => goToUnit(prevUnit.chapterId, prevUnit.unit.id)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-2xs"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="truncate max-w-[40vw] sm:max-w-none">
                      이전: CH {String(prevUnit.chapterNumber).padStart(2, '0')} U{String(prevUnit.unit.unitNumber).padStart(2, '0')} {prevUnit.unit.title}
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                {nextUnit ? (
                  <button
                    onClick={() => goToUnit(nextUnit.chapterId, nextUnit.unit.id)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
                  >
                    <span className="truncate max-w-[40vw] sm:max-w-none">
                      다음: CH {String(nextUnit.chapterNumber).padStart(2, '0')} U{String(nextUnit.unit.unitNumber).padStart(2, '0')} {nextUnit.unit.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                ) : (
                  <span className="text-xs font-bold text-emerald-600 px-2">마지막 유닛입니다. 수고하셨어요!</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: Chapter Overview */}
        {currentView === 'overview' && (
          <OverviewView onSelectUnit={goToUnit} />
        )}

        {/* VIEW 3: Vocab Flashcard Study */}
        {currentView === 'vocab' && (
          <VocabView
            onSpeak={speak}
            isPlaying={isPlaying}
            playingText={currentText}
            initialDay={vocabDay}
            isAutoPlaying={isAutoPlaying}
            autoPlayIndex={autoPlayIndex}
            onAutoPlay={startAutoPlay}
            onStopAutoPlay={stop}
          />
        )}

        {/* VIEW 4: Bookmarks */}
        {currentView === 'bookmarks' && (
          <BookmarksView
            bookmarkedSentences={bookmarkedSentenceObjects}
            onToggleBookmark={toggleBookmark}
            onToggleComplete={toggleSentenceComplete}
            isBookmarked={isBookmarked}
            isCompleted={isCompleted}
            onSpeak={speak}
            isPlaying={isPlaying}
            playingText={currentText}
            isAutoPlaying={isAutoPlaying}
            autoPlayIndex={autoPlayIndex}
            onToggleAutoPlay={handleToggleAutoPlayBookmarks}
            wrongQuizItems={wrongQuizItems}
            onClearWrong={clearQuizWrong}
            onSelectUnit={goToUnit}
          />
        )}
      </main>

      {/* 모바일 하단 내비게이션 바 */}
      <BottomNav
        currentView={currentView}
        onViewChange={(v) => {
          stop();
          setCurrentView(v);
        }}
        bookmarkCount={bookmarks.length}
      />

      {/* 첫 방문 온보딩 모달 */}
      {showOnboarding && <OnboardingModal onClose={closeOnboarding} />}

      {/* PWA 설치 유도 배너 */}
      {showInstallBanner && (
        <InstallBanner
          deferredPrompt={deferredPrompt}
          isIOS={isIOS}
          onInstall={handleInstall}
          onDismiss={dismissInstallBanner}
        />
      )}
    </div>
  );
};
export default App;
