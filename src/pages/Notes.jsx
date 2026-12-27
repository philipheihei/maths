import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home as HomeIcon, ChevronDown, ChevronRight } from 'lucide-react';
import { NOTES_DATA, NOTES_COMPONENTS, getNotesForLevel } from '../notes/notesData';
import { loadKatexOnce } from '../utils/katexLoader';

const PAGED_JS_PRINT_CSS = `
  @page {
    size: A4 portrait;
    margin: 10mm 9mm 14mm 9mm;

    @bottom-left {
      content: string(chapter-title);
      font-size: 9pt;
      color: #64748b;
    }

    @bottom-right {
      content: "p." counter(page) " / " counter(pages);
      font-size: 9pt;
      color: #64748b;
    }
  }

  .print-chapter-running-title {
    string-set: chapter-title content();
  }

  .print-topic-chapter {
    break-before: page;
    page-break-before: always;
  }

  .print-topic-chapter:first-of-type {
    break-before: auto;
    page-break-before: auto;
  }

  .print-topic-chapter .print-section-header {
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }

  .print-topic-chapter h1,
  .print-topic-chapter h2,
  .print-topic-chapter h3,
  .print-topic-chapter h4 {
    break-after: avoid;
    page-break-after: avoid;
  }

  .print-topic-chapter .rounded-lg,
  .print-topic-chapter .rounded-xl,
  .print-topic-chapter tr,
  .print-topic-chapter pre,
  .print-topic-chapter blockquote,
  .print-topic-chapter svg,
  .print-topic-chapter img,
  .print-topic-chapter .katex-display {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .print-topic-chapter p,
  .print-topic-chapter li {
    orphans: 3;
    widows: 3;
  }
`;

const clearPagedJsStyles = () => {
  document.querySelectorAll('style[data-pagedjs-inserted-styles]').forEach((el) => el.remove());
};

const waitForAnimationFrames = (count = 2) => new Promise((resolve) => {
  const step = (remaining) => {
    if (remaining <= 0) resolve();
    else requestAnimationFrame(() => step(remaining - 1));
  };
  step(count);
});

const PagedPrintDocument = ({ printSelection, printTopics, isSpreadView, onStatusChange }) => {
  const stagingRef = useRef(null);
  const outputRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const outputEl = outputRef.current;
    const stagingEl = stagingRef.current;
    if (!outputEl || !stagingEl) return undefined;

    const runPagination = async () => {
      onStatusChange({ status: 'loading', pageCount: 0, error: null });
      outputEl.innerHTML = '';
      clearPagedJsStyles();

      try {
        // Ensure KaTeX CSS/JS and webfonts are ready before Paged.js measures heights.
        await loadKatexOnce().catch(() => {});
        await waitForAnimationFrames(3);
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
        await waitForAnimationFrames(2);
        if (cancelled) return;

        const { Previewer } = await import('pagedjs');
        if (cancelled) return;

        const fragment = document.createDocumentFragment();
        Array.from(stagingEl.children).forEach((child) => {
          fragment.appendChild(child.cloneNode(true));
        });

        const previewer = new Previewer();
        const stylesheetObj = { [window.location.href]: PAGED_JS_PRINT_CSS };
        const flow = await previewer.preview(fragment, [stylesheetObj], outputEl);

        if (cancelled) {
          outputEl.innerHTML = '';
          clearPagedJsStyles();
          return;
        }

        const totalPages = flow?.total || outputEl.querySelectorAll('.pagedjs_page').length;
        onStatusChange({ status: 'ready', pageCount: totalPages, error: null });
      } catch (err) {
        if (!cancelled) {
          console.error('Paged.js pagination failed:', err);
          onStatusChange({ status: 'error', pageCount: 0, error: err?.message || '分頁失敗' });
        }
      }
    };

    runPagination();

    return () => {
      cancelled = true;
      if (outputEl) outputEl.innerHTML = '';
      clearPagedJsStyles();
    };
  }, [printSelection]);

  return (
    <>
      <div className="print-paged-staging" aria-hidden="true">
        <div ref={stagingRef} className="print-paged-source">
          {printTopics.map((topic) => {
            const TopicComponent = NOTES_COMPONENTS[topic.id];
            if (!TopicComponent) return null;
            return (
              <section key={`${topic._level}-${topic.id}`} className="print-topic-chapter">
                <div className="print-chapter-running-title">{`${topic._level} ${topic.topic}`}</div>
                <TopicComponent activeSub={null} onNavigate={() => {}} />
              </section>
            );
          })}
        </div>
      </div>
      <div
        ref={outputRef}
        className={`print-paged-output ${isSpreadView ? 'print-spread-view' : ''}`}
      />
    </>
  );
};

// ========================================
// Notes 主頁面
// ========================================
const Notes = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isCleanPrintPath = location.pathname === '/notes/print';
  const requestedTopic = searchParams.get('topic');
  const isPrintMode = isCleanPrintPath || searchParams.get('print') === '1';
  const isPrintPreview = isCleanPrintPath || (isPrintMode && searchParams.get('preview') === '1');
  const printLevel = searchParams.get('level');
  const printGroup = searchParams.get('group');
  const seniorLevels = ['F4', 'F5', 'F6'];
  const printableJuniorLevels = ['F1', 'F2', 'F3'];
  const initialPrintSelection = printGroup === 'senior' || printGroup === 'f4-6' || ['F4', 'F5', 'F6'].includes(printLevel)
    ? 'senior'
    : (printLevel && printableJuniorLevels.includes(printLevel) ? printLevel : 'F1');

  const [printSelection, setPrintSelection] = useState(initialPrintSelection);
  const printLevels = printSelection === 'senior'
    ? seniorLevels
    : [printSelection];
  const printTopics = printLevels.flatMap((lvl) =>
    (NOTES_DATA[lvl] || []).map((topic) => ({ ...topic, _level: lvl }))
  );

  const getInitialState = () => {
    if (requestedTopic) {
      for (const [lvl, topics] of Object.entries(NOTES_DATA)) {
        const found = topics.find(t => t.id === requestedTopic);
        if (found) {
          return {
            level: lvl,
            topic: found.id,
            subtopic: found.subtopics && found.subtopics.length > 0 ? found.subtopics[0].id : null
          };
        }
      }
    }
    return { level: 'F1', topic: NOTES_DATA.F1?.[0]?.id ?? null, subtopic: null };
  };

  const initState = getInitialState();

  useLayoutEffect(() => {
    if (!requestedTopic && !isPrintMode) {
      window.scrollTo(0, 0);
    }
  }, []);

  const [selectedLevel, setSelectedLevel] = useState(initState.level);
  const [expandedTopics, setExpandedTopics] = useState(
    requestedTopic && initState.topic ? { [initState.topic]: true } : {}
  );
  const [activeTopic, setActiveTopic] = useState(initState.topic);
  const [activeSubtopic, setActiveSubtopic] = useState(initState.subtopic);
  const [isCalculatorTeaching, setIsCalculatorTeaching] = useState(false);
  const [isSpreadView, setIsSpreadView] = useState(false);
  const [pagedStatus, setPagedStatus] = useState({ status: 'idle', pageCount: 0, error: null });

  const levels = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', '高中甲(一)'];
  const notes = getNotesForLevel(selectedLevel);
  const lastSelectedLevel = useRef(selectedLevel);

  useEffect(() => {
    if (lastSelectedLevel.current === selectedLevel) return;
    lastSelectedLevel.current = selectedLevel;

    const levelNotes = getNotesForLevel(selectedLevel);
    if (levelNotes.length > 0) {
      const firstTopic = levelNotes[0];
      setActiveTopic(firstTopic.id);
      setActiveSubtopic(null);
      const expanded = {};
      levelNotes.forEach(t => { expanded[t.id] = false; });
      setExpandedTopics(expanded);
    } else {
      setActiveTopic(null);
      setActiveSubtopic(null);
      setExpandedTopics({});
    }
  }, [selectedLevel]);

  useEffect(() => {
    if (isPrintMode) {
      setPrintSelection(initialPrintSelection);
    }
  }, [isPrintMode, initialPrintSelection]);

  const toggleTopic = (topicId) => {
    setExpandedTopics(prev => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const selectTopic = (topicId) => {
    setIsCalculatorTeaching(false);
    setActiveTopic(topicId);
    const topic = notes.find(t => t.id === topicId);
    setActiveSubtopic(topic && topic.subtopics.length > 0 ? topic.subtopics[0].id : null);
    setExpandedTopics(prev => ({ ...prev, [topicId]: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectSubtopic = (topicId, subId) => {
    setActiveTopic(topicId);
    setActiveSubtopic(subId);
    setExpandedTopics(prev => ({ ...prev, [topicId]: true }));
  };

  const navigateTo = (level, topicId, subId) => {
    setIsCalculatorTeaching(false);
    setSelectedLevel(level);
    setTimeout(() => {
      setActiveTopic(topicId);
      setActiveSubtopic(subId);
      setExpandedTopics(prev => ({ ...prev, [topicId]: true }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const ActiveComponent = isCalculatorTeaching
    ? NOTES_COMPONENTS['calculator-keys']
    : (activeTopic ? NOTES_COMPONENTS[activeTopic] : null);

  const colorMap = {
    purple: { activeBg: 'bg-purple-100', activeText: 'text-purple-700', activeBorder: 'border-purple-500', numActive: 'bg-purple-500 text-white', numInactive: 'bg-purple-100 text-purple-600' },
    blue: { activeBg: 'bg-blue-100', activeText: 'text-blue-700', activeBorder: 'border-blue-500', numActive: 'bg-blue-500 text-white', numInactive: 'bg-blue-100 text-blue-600' },
    green: { activeBg: 'bg-green-100', activeText: 'text-green-700', activeBorder: 'border-green-500', numActive: 'bg-green-500 text-white', numInactive: 'bg-green-100 text-green-600' },
    red: { activeBg: 'bg-red-100', activeText: 'text-red-700', activeBorder: 'border-red-500', numActive: 'bg-red-500 text-white', numInactive: 'bg-red-100 text-red-600' },
    teal: { activeBg: 'bg-teal-100', activeText: 'text-teal-700', activeBorder: 'border-teal-500', numActive: 'bg-teal-500 text-white', numInactive: 'bg-teal-100 text-teal-600' },
    orange: { activeBg: 'bg-orange-100', activeText: 'text-orange-700', activeBorder: 'border-orange-500', numActive: 'bg-orange-500 text-white', numInactive: 'bg-orange-100 text-orange-600' },
    indigo: { activeBg: 'bg-indigo-100', activeText: 'text-indigo-700', activeBorder: 'border-indigo-500', numActive: 'bg-indigo-500 text-white', numInactive: 'bg-indigo-100 text-indigo-600' },
  };

  const renderTOC = (isMobile = false) => {
    if (notes.length === 0) return <p className="text-sm text-slate-400 text-center py-4">暫無筆記</p>;

    return (
      <nav className="space-y-1">
        {notes.map((topic) => {
          const isExpanded = expandedTopics[topic.id];
          const isActive = activeTopic === topic.id;
          const tc = colorMap[topic.color] || colorMap.blue;

          return (
            <div key={topic.id}>
              <button
                onClick={() => {
                  if (isActive && isExpanded) {
                    toggleTopic(topic.id);
                  } else {
                    selectTopic(topic.id);
                  }
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-all flex items-center gap-2 text-sm font-bold ${
                  isActive ? `${tc.activeBg} ${tc.activeText}` : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {isExpanded ? <ChevronDown className="w-4 h-4 flex-shrink-0" /> : <ChevronRight className="w-4 h-4 flex-shrink-0" />}
                <span className="truncate">{topic.topic}</span>
              </button>
              {isExpanded && (
                <div className={`${isMobile ? 'ml-5' : 'ml-4'} mt-1 space-y-1`}>
                  {topic.subtopics.map((sub) => {
                    const sc = colorMap[sub.color] || colorMap.blue;
                    const isSubActive = activeTopic === topic.id && activeSubtopic === sub.id;
                    const displayTitle = sub.title.replace(/^\d+[A-Za-z]?[.．、)]\s*/, '');
                    return (
                      <button
                        key={sub.id}
                        onClick={() => selectSubtopic(topic.id, sub.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center gap-2 text-sm ${
                          isSubActive
                            ? `${sc.activeBg} ${sc.activeText} font-bold border-l-4 ${sc.activeBorder}`
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs leading-none font-bold ${isSubActive ? sc.numActive : sc.numInactive}`}>
                          {sub.num}
                        </span>
                        <span className="truncate">{displayTitle}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    );
  };

  if (isPrintMode) {
    return (
      <div className={`print-root min-h-screen bg-white px-4 py-6 md:px-8 ${isPrintPreview ? 'print-preview' : ''}`}>
        {isPrintPreview && (
          <div className="print-preview-toolbar sticky top-0 z-30 mx-auto mb-4 max-w-5xl rounded-xl border border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <span>A4 Reader 預覽模式</span>
                {pagedStatus.status === 'loading' && (
                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">排版分頁中…</span>
                )}
                {pagedStatus.status === 'ready' && (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">共 {pagedStatus.pageCount} 頁</span>
                )}
                {pagedStatus.status === 'error' && (
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">分頁失敗</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  ['F1', 'F1'],
                  ['F2', 'F2'],
                  ['F3', 'F3'],
                  ['senior', 'F4-6'],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setPrintSelection(value)}
                    className={`rounded-lg border px-3 py-1.5 font-bold ${
                      printSelection === value
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
                <button
                  onClick={() => setIsSpreadView((current) => !current)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-700 hover:bg-slate-50"
                >
                  {isSpreadView ? '單頁顯示' : '雙面顯示'}
                </button>
                <button
                  onClick={() => window.print()}
                  disabled={pagedStatus.status === 'loading'}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  高質素列印／另存 PDF
                </button>
              </div>
            </div>
          </div>
        )}
        {printTopics.length === 0 ? (
          <div className="max-w-3xl mx-auto border border-amber-300 bg-amber-50 text-amber-800 rounded-xl p-4">
            <h2 className="text-lg font-bold">列印模式參數無效</h2>
            <p className="mt-2 text-sm">請使用 /notes/print，然後在頁面上選擇 F1、F2、F3 或高中。</p>
          </div>
        ) : (
          <>
            {pagedStatus.status === 'loading' && (
              <div className="print-paged-status mx-auto mb-4 max-w-md rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center text-sm text-indigo-800">
                正在使用 Paged.js 進行 A4 排版分頁，請稍候…
              </div>
            )}
            {pagedStatus.status === 'error' && (
              <div className="print-paged-status mx-auto mb-4 max-w-lg rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                排版時發生錯誤：{pagedStatus.error}
              </div>
            )}
            <PagedPrintDocument
              printSelection={printSelection}
              printTopics={printTopics}
              isSpreadView={isSpreadView}
              onStatusChange={setPagedStatus}
            />
          </>

        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* 頂部導航 */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors">
            <HomeIcon className="w-5 h-5" />
            <span className="text-sm font-medium">返回主頁</span>
          </Link>
          <div className="text-indigo-600">
            <span className="font-bold text-lg">電子筆記 (測試編輯中)</span>
          </div>
          <div className="w-24" />
        </div>
      </div>

      {/* 課題選擇 */}
      <div className="max-w-7xl mx-auto px-4 pt-4 pb-2">
        <div className="bg-white rounded-xl shadow-sm p-3 flex items-center gap-2 flex-wrap">
          <span className="text-sm text-slate-500 font-medium mr-2">課題：</span>
          {levels.map(level => (
            <button
              key={level}
              onClick={() => {
                setIsCalculatorTeaching(false);
                setActiveSubtopic(null);
                setSelectedLevel(level);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                selectedLevel === level && !isCalculatorTeaching
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {level}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setIsCalculatorTeaching(true);
              setActiveTopic(null);
              setActiveSubtopic(null);
              setExpandedTopics({});
            }}
            aria-pressed={isCalculatorTeaching}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              isCalculatorTeaching
                ? 'bg-orange-500 text-white shadow-md'
                : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
            }`}
          >
            計算機教學
          </button>
        </div>
      </div>

      <div className="flex max-w-7xl mx-auto">
        {/* 左側目錄 */}
        {!isCalculatorTeaching && <aside className="hidden md:block w-72 flex-shrink-0">
          <div className="sticky top-20 p-4">
            <div className="bg-white rounded-2xl shadow-lg p-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
              <h3 className="font-bold text-slate-700 mb-4">目錄</h3>
              {renderTOC(false)}
            </div>
          </div>
        </aside>}

        {/* 右側內容 */}
        <main className="flex-1 p-4 min-w-0">
          {/* 手機版目錄 */}
          {!isCalculatorTeaching && <div className="md:hidden mb-4">
            <div className="bg-white rounded-xl shadow-sm p-3">
              <h3 className="font-bold text-slate-700 mb-2 text-sm">目錄</h3>
              {renderTOC(true)}
            </div>
          </div>}

          {/* Notes 內容 */}
          {ActiveComponent ? (
            <ActiveComponent activeSub={activeSubtopic} onNavigate={navigateTo} />
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <h2 className="text-xl font-bold text-slate-400 mb-2">
                {notes.length === 0 ? '此級別暫無筆記' : '請從左側目錄選擇主題'}
              </h2>
              <p className="text-slate-400">
                {notes.length === 0 ? '筆記將會陸續加入，敬請期待！' : '點擊主題開始閱讀'}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Notes;
