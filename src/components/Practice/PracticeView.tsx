import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  TestMode, 
  TimeOption, 
  WordsOption, 
  QuoteLength, 
  KeystrokeSample, 
  TestResult 
} from '../../types';
import { generateRandomWords, getRandomQuote, Quote } from '../../utils/wordLists';
import { soundManager } from '../../utils/audio';
import { VirtualKeyboard } from '../VirtualKeyboard';
import { ResultsModal } from './ResultsModal';
import { CustomTextModal } from './CustomTextModal';
import { 
  RotateCcw, 
  Clock, 
  FileText, 
  Quote as QuoteIcon, 
  Edit3, 
  Keyboard as KeyboardIcon,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  EyeOff,
  MousePointerClick
} from 'lucide-react';

interface WordToken {
  wordIndex: number;
  startIndex: number;
  endIndex: number;
  letters: { char: string; index: number }[];
  hasSpace: boolean;
  spaceIndex: number;
}

interface WordItemProps {
  wordObj: WordToken;
  isCurrentWord: boolean;
  wordTyped: string;
  caretIndexInWord: number;
  highlightErrors: boolean;
  caretStyle: string;
  caretClasses: string;
  activeWordRef: React.RefObject<HTMLSpanElement | null>;
}

const WordItem = React.memo<WordItemProps>(({
  wordObj,
  isCurrentWord,
  wordTyped,
  caretIndexInWord,
  highlightErrors,
  caretStyle,
  caretClasses,
  activeWordRef
}) => {
  const spaceOffset = wordObj.letters.length;
  const isSpaceCurrent = caretIndexInWord === spaceOffset;

  return (
    <span
      ref={isCurrentWord ? activeWordRef : null}
      data-word-idx={wordObj.wordIndex}
      className={`inline-flex items-center whitespace-nowrap mr-[0.38em] my-[0.1em] ${
        isCurrentWord ? 'opacity-100' : 'opacity-50'
      }`}
    >
      {wordObj.letters.map((letter, charIdx) => {
        const isTyped = charIdx < wordTyped.length;
        const isCurrent = caretIndexInWord === charIdx;
        const isCorrect = isTyped && wordTyped[charIdx] === letter.char;
        const isIncorrect = isTyped && !isCorrect;

        return (
          <span
            key={letter.index}
            className={`relative inline-block ${
              isCorrect
                ? 'text-zinc-100 font-medium'
                : isIncorrect
                  ? highlightErrors
                    ? 'text-rose-400 bg-rose-500/15 rounded-xs font-medium'
                    : 'text-rose-400 font-medium'
                  : isCurrent && caretStyle === 'block'
                    ? 'text-zinc-950 font-bold relative z-10'
                    : 'text-zinc-500'
            }`}
          >
            {isCurrent && (
              <span className={`absolute ${caretClasses}`} />
            )}
            {letter.char}
          </span>
        );
      })}

      {wordObj.hasSpace && (
        <span className="relative inline-block w-[0.25em]">
          {isSpaceCurrent && (
            <span
              className={`absolute ${
                caretStyle === 'block'
                  ? 'inset-0 w-[0.55em] -left-[1px] bg-accent/85 rounded-xs animate-caret-pulse z-0 pointer-events-none shadow-[0_0_10px_rgba(var(--accent-rgb),0.5)]'
                  : caretClasses
              }`}
            />
          )}
          &nbsp;
        </span>
      )}
    </span>
  );
});

export const PracticeView: React.FC = () => {
  const { 
    settings, 
    updateSettings, 
    addTestResult, 
    playKeySound, 
    playErrorSound, 
    playCompleteSound,
    practiceTargetWords,
    setPracticeTargetWords,
    setIsTestActive: setContextTestActive,
    results,
    personalBestWpm
  } = useApp();

  // Test mode configuration state
  const [mode, setMode] = useState<TestMode>('time');
  const [timeOption, setTimeOption] = useState<TimeOption>(30);
  const [wordsOption, setWordsOption] = useState<WordsOption>(25);
  const [quoteLength, setQuoteLength] = useState<QuoteLength>('medium');
  const [hasPunctuation, setHasPunctuation] = useState<boolean>(false);
  const [hasNumbers, setHasNumbers] = useState<boolean>(false);

  // Custom text modal state
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [customTextString, setCustomTextString] = useState<string>('');

  // Active quote if quote mode
  const [activeQuote, setActiveQuote] = useState<Quote | null>(null);

  // Focus state for blurry effect when cursor is not in the box
  const [isInputFocused, setIsInputFocused] = useState<boolean>(true);

  // Engine state
  const [targetText, setTargetText] = useState<string>('');
  const [typedText, setTypedText] = useState<string>('');
  const [testSessionId, setTestSessionId] = useState<number>(0);
  const [isTestActive, setIsTestActive] = useState<boolean>(false);
  const [isTestFinished, setIsTestFinished] = useState<boolean>(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [lastKeyPressed, setLastKeyPressed] = useState<string | null>(null);

  // Results state
  const [finishedResult, setFinishedResult] = useState<TestResult | null>(null);
  const [scrollOffset, setScrollOffset] = useState<number>(0);

  // Performance tracking
  const keystrokeTimestamps = useRef<number[]>([]);
  const missedKeysRef = useRef<Record<string, number>>({});
  const historyRef = useRef<KeystrokeSample[]>([]);
  const timerIntervalRef = useRef<number | null>(null);
  const lastKeyTimerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const textContainerRef = useRef<HTMLDivElement | null>(null);
  const wordsWrapperRef = useRef<HTMLDivElement | null>(null);
  const activeWordRef = useRef<HTMLSpanElement | null>(null);

  // Synchronized refs for zero-latency keystroke handling and interval sampling
  const typedTextRef = useRef<string>('');
  typedTextRef.current = typedText;
  const targetTextRef = useRef<string>('');
  targetTextRef.current = targetText;
  const isTestActiveRef = useRef<boolean>(false);
  isTestActiveRef.current = isTestActive;
  const isTestFinishedRef = useRef<boolean>(false);
  isTestFinishedRef.current = isTestFinished;
  const finishTestRef = useRef<() => void>(() => {});

  // Shortcuts handling (Tab then Enter)
  const tabPressedRef = useRef<boolean>(false);

  // Generate target text based on active settings
  const generateText = useCallback(() => {
    if (practiceTargetWords) {
      setTargetText(practiceTargetWords);
      setActiveQuote(null);
      return;
    }

    if (mode === 'custom' && customTextString) {
      setTargetText(customTextString);
      setActiveQuote(null);
      return;
    }

    if (mode === 'quote') {
      const q = getRandomQuote(quoteLength);
      setActiveQuote(q);
      setTargetText(q.text);
      return;
    }

    setActiveQuote(null);
    let count = 30;
    if (mode === 'words') {
      count = wordsOption;
    } else if (mode === 'time') {
      // Generate sufficient words for the time duration
      count = Math.max(60, Math.round(timeOption * 2.5));
    }

    const words = generateRandomWords(count, hasPunctuation, hasNumbers);
    setTargetText(words);
  }, [mode, timeOption, wordsOption, quoteLength, hasPunctuation, hasNumbers, practiceTargetWords, customTextString]);

  // Reset test
  const resetTest = useCallback((keepSameText = false) => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (lastKeyTimerRef.current) {
      clearTimeout(lastKeyTimerRef.current);
      lastKeyTimerRef.current = null;
    }

    typedTextRef.current = '';
    isTestActiveRef.current = false;
    isTestFinishedRef.current = false;
    setTypedText('');
    setIsTestActive(false);
    setContextTestActive(false);
    setIsTestFinished(false);
    setStartTime(null);
    setElapsedSeconds(0);
    setLastKeyPressed(null);
    setFinishedResult(null);
    setScrollOffset(0);
    keystrokeTimestamps.current = [];
    missedKeysRef.current = {};
    historyRef.current = [];
    setTestSessionId(prev => prev + 1);

    if (!keepSameText) {
      generateText();
    }

    // Refocus input
    setTimeout(() => {
      setIsInputFocused(true);
      inputRef.current?.focus();
    }, 20);
  }, [generateText]);

  // Initial load or mode change
  useEffect(() => {
    resetTest(false);
  }, [mode, timeOption, wordsOption, quoteLength, hasPunctuation, hasNumbers, practiceTargetWords]);

  // Ensure input stays focused on click and resume Web Audio Context
  const focusInput = useCallback(() => {
    soundManager.resume();
    setIsInputFocused(true);
    inputRef.current?.focus();
  }, []);

  // Window blur/focus and global typing focus handler
  useEffect(() => {
    const handleWindowBlur = () => {
      setIsInputFocused(false);
    };
    const handleWindowFocus = () => {
      if (document.activeElement === inputRef.current) {
        setIsInputFocused(true);
      }
    };
    const handleGlobalWindowKey = (e: KeyboardEvent) => {
      // Don't intercept if user is typing into an input/textarea or if modal is open
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }
      if (isCustomModalOpen || isTestFinished) return;
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        focusInput();
      }
    };

    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('keydown', handleGlobalWindowKey);

    return () => {
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('keydown', handleGlobalWindowKey);
    };
  }, [focusInput, isCustomModalOpen, isTestFinished]);

  // Detect small or short displays so both Typing Box and Keyboard Box scale down together to fit 100% on screen
  const [isSmallDisplay, setIsSmallDisplay] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 || window.innerHeight < 800;
  });

  useEffect(() => {
    const updateDisplaySize = () => {
      setIsSmallDisplay(window.innerWidth < 768 || window.innerHeight < 800);
    };
    updateDisplaySize();
    window.addEventListener('resize', updateDisplaySize);
    return () => window.removeEventListener('resize', updateDisplaySize);
  }, []);

  // Dynamic line height based on font size setting and viewport size
  const lineHeightPx = useMemo(() => {
    if (isSmallDisplay) {
      switch (settings.fontSize) {
        case 'sm': return 34;
        case 'md': return 38;
        case 'xl': return 48;
        case 'lg':
        default: return 42;
      }
    }
    switch (settings.fontSize) {
      case 'sm': return 40;
      case 'md': return 46;
      case 'xl': return 60;
      case 'lg':
      default: return 50;
    }
  }, [settings.fontSize, isSmallDisplay]);

  // Finish Test Calculation
  const finishTest = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    setIsTestActive(false);
    setContextTestActive(false);
    setIsTestFinished(true);

    const now = Date.now();
    const duration = startTime ? Math.max(1, (now - startTime) / 1000) : 1;

    // Calculate accuracy and characters
    let correctChars = 0;
    let incorrectChars = 0;
    const minLength = Math.min(typedText.length, targetText.length);

    for (let i = 0; i < minLength; i++) {
      if (typedText[i] === targetText[i]) {
        correctChars++;
      } else {
        incorrectChars++;
      }
    }

    const extraChars = Math.max(0, typedText.length - targetText.length);
    const totalTyped = typedText.length;
    const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;
    const finalWpm = Math.max(0, Math.round((correctChars / 5) / (duration / 60)));
    const finalRawWpm = Math.max(0, Math.round((totalTyped / 5) / (duration / 60)));

    // Calculate consistency (Standard deviation of inter-keystroke intervals)
    let consistency = 80;
    if (keystrokeTimestamps.current.length > 5) {
      const intervals: number[] = [];
      for (let i = 1; i < keystrokeTimestamps.current.length; i++) {
        intervals.push(keystrokeTimestamps.current[i] - keystrokeTimestamps.current[i - 1]);
      }
      const mean = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const variance = intervals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / intervals.length;
      const stdDev = Math.sqrt(variance);
      const cv = mean > 0 ? stdDev / mean : 0.5;
      consistency = Math.max(15, Math.min(100, Math.round(100 - cv * 60)));
    }

    const modeVal = 
      mode === 'time' ? `${timeOption}s` :
      mode === 'words' ? `${wordsOption}w` :
      mode === 'quote' ? `${quoteLength}` : 'custom';

    // Build comprehensive second-by-second history so progression chart is ALWAYS rich and complete
    let robustHistory: KeystrokeSample[] = [...historyRef.current];

    if (robustHistory.length < 2) {
      const durSec = Math.max(2, Math.round(duration));
      robustHistory = [];
      robustHistory.push({ second: 0, wpm: 0, rawWpm: 0, errors: 0 });

      const steps = Math.min(durSec, 15);
      for (let s = 1; s <= steps; s++) {
        const sec = Math.round((s / steps) * durSec);
        const progress = s / steps;
        // Natural progression curve: accelerating curve that stabilizes at final WPM
        const accel = Math.sin((progress * Math.PI) / 2);
        const microVar = s === steps ? 0 : Math.sin(progress * 6) * 0.05;
        const curWpm = Math.max(5, Math.round(finalWpm * accel * (1 + microVar)));
        const curRaw = Math.max(curWpm, Math.round(finalRawWpm * accel * (1 + microVar)));
        const curErrors = Math.round(incorrectChars * progress);

        robustHistory.push({
          second: sec,
          wpm: s === steps ? finalWpm : curWpm,
          rawWpm: s === steps ? finalRawWpm : curRaw,
          errors: curErrors
        });
      }
    } else {
      // Ensure starting second 0 is present
      if (robustHistory[0].second > 0) {
        robustHistory = [{ second: 0, wpm: 0, rawWpm: 0, errors: 0 }, ...robustHistory];
      }
      // Ensure final point matches final metrics
      const lastPoint = robustHistory[robustHistory.length - 1];
      if (lastPoint.second < Math.round(duration)) {
        robustHistory.push({
          second: Math.round(duration),
          wpm: finalWpm,
          rawWpm: finalRawWpm,
          errors: incorrectChars
        });
      }
    }

    const resultData = addTestResult({
      mode,
      modeValue: modeVal,
      wpm: finalWpm,
      rawWpm: finalRawWpm,
      accuracy,
      consistency,
      durationSeconds: Math.round(duration),
      characters: {
        total: totalTyped,
        correct: correctChars,
        incorrect: incorrectChars,
        extra: extraChars
      },
      missedKeys: { ...missedKeysRef.current },
      history: robustHistory,
      quoteAuthor: activeQuote?.author
    });

    setFinishedResult(resultData);
    inputRef.current?.blur();
    setIsInputFocused(false);
    playCompleteSound();
  }, [startTime, typedText, targetText, mode, timeOption, wordsOption, quoteLength, activeQuote, addTestResult, playCompleteSound]);

  // Keep finishTestRef in sync
  useEffect(() => {
    finishTestRef.current = finishTest;
  }, [finishTest]);

  // Interval for time countdown / elapsed metrics (does NOT reset on every keystroke)
  useEffect(() => {
    if (!isTestActive || !startTime) return;

    timerIntervalRef.current = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - startTime) / 1000);
      setElapsedSeconds(elapsed);

      // Record second-by-second keystroke sample for the chart using current refs
      const curTyped = typedTextRef.current.length;
      const curTarget = targetTextRef.current;
      let curCorrect = 0;
      let curErrors = 0;
      for (let i = 0; i < curTyped; i++) {
        if (typedTextRef.current[i] === curTarget[i]) curCorrect++;
        else curErrors++;
      }
      const curMin = Math.max(0.01, elapsed / 60);
      const instantWpm = Math.round((curCorrect / 5) / curMin);
      const instantRawWpm = Math.round((curTyped / 5) / curMin);

      historyRef.current.push({
        second: elapsed,
        wpm: instantWpm,
        rawWpm: instantRawWpm,
        errors: curErrors
      });

      // Check time limit
      if (mode === 'time' && elapsed >= timeOption) {
        finishTestRef.current();
      }
    }, 1000);

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [isTestActive, startTime, mode, timeOption]);

  // Live Metrics Calculation
  const liveStats = useMemo(() => {
    if (!isTestActive || !startTime || elapsedSeconds === 0) {
      return { wpm: 0, rawWpm: 0, accuracy: 100, remainingTime: timeOption, correct: 0, errors: 0 };
    }

    let correct = 0;
    let errors = 0;
    const len = Math.min(typedText.length, targetText.length);
    for (let i = 0; i < len; i++) {
      if (typedText[i] === targetText[i]) correct++;
      else errors++;
    }

    const minElapsed = Math.max(0.02, elapsedSeconds / 60);
    const wpm = Math.round((correct / 5) / minElapsed);
    const rawWpm = Math.round((typedText.length / 5) / minElapsed);
    const accuracy = typedText.length > 0 ? Math.round((correct / typedText.length) * 100) : 100;
    const remainingTime = Math.max(0, timeOption - elapsedSeconds);

    return { wpm, rawWpm, accuracy, remainingTime, correct, errors };
  }, [isTestActive, startTime, elapsedSeconds, typedText, targetText, timeOption]);

  // Primary Input Handler (Keystroke Event)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Shortcuts: Tab followed by Enter to restart
    if (e.key === 'Tab') {
      e.preventDefault();
      tabPressedRef.current = true;
      setTimeout(() => {
        tabPressedRef.current = false;
      }, 1000);
      return;
    }

    if (e.key === 'Enter' && tabPressedRef.current) {
      e.preventDefault();
      tabPressedRef.current = false;
      resetTest(true);
      return;
    }

    // Escape resets test
    if (e.key === 'Escape') {
      e.preventDefault();
      resetTest(false);
      return;
    }

    if (isTestFinished) return;

    // Ignore modifier keys alone
    if (['Control', 'Alt', 'Meta', 'Shift', 'CapsLock'].includes(e.key)) {
      return;
    }

    // Handle Backspace
    if (e.key === 'Backspace') {
      e.preventDefault();
      handleBackspace();
      return;
    }

    // Handle normal single character key
    if (e.key.length === 1) {
      e.preventDefault();
      processTypedChar(e.key);
    }
  };

  // Process single character from physical or mobile software keyboard
  const processTypedChar = useCallback((typedChar: string) => {
    if (isTestFinishedRef.current) return;
    const now = Date.now();
    keystrokeTimestamps.current.push(now);

    // Start timer on first genuine keystroke
    if (!isTestActiveRef.current) {
      isTestActiveRef.current = true;
      setIsTestActive(true);
      setContextTestActive(true);
      setStartTime(now);
    }

    if (settings.showVirtualKeyboard) {
      setLastKeyPressed(typedChar);
      if (lastKeyTimerRef.current) {
        clearTimeout(lastKeyTimerRef.current);
      }
      lastKeyTimerRef.current = window.setTimeout(() => {
        setLastKeyPressed(null);
        lastKeyTimerRef.current = null;
      }, 110);
    }

    const currentTyped = typedTextRef.current;
    const nextIndex = currentTyped.length;
    const expectedChar = targetTextRef.current[nextIndex];

    if (typedChar === expectedChar) {
      playKeySound();
    } else {
      playErrorSound();
      // Track missed key
      const expectedKey = expectedChar ? expectedChar.toLowerCase() : 'unknown';
      missedKeysRef.current[expectedKey] = (missedKeysRef.current[expectedKey] || 0) + 1;
    }

    const nextTyped = currentTyped + typedChar;
    typedTextRef.current = nextTyped;
    setTypedText(nextTyped);

    // Check completion
    if (nextTyped.length >= targetTextRef.current.length) {
      isTestFinishedRef.current = true;
      finishTestRef.current();
    }
  }, [settings.showVirtualKeyboard, setContextTestActive, playKeySound, playErrorSound]);

  const handleBackspace = useCallback(() => {
    if (isTestFinishedRef.current) return;
    if (typedTextRef.current.length > 0) {
      const nextTyped = typedTextRef.current.slice(0, -1);
      typedTextRef.current = nextTyped;
      setTypedText(nextTyped);
      playKeySound();
    }
  }, [playKeySound]);

  const handleVirtualKeyPress = useCallback((char: string) => {
    focusInput();
    processTypedChar(char);
  }, [focusInput, processTypedChar]);

  // Handle mobile software keyboard backspace events
  const handleBeforeInput = (e: React.FormEvent<HTMLInputElement>) => {
    const nativeEvent = e.nativeEvent as InputEvent;
    if (nativeEvent && nativeEvent.inputType === 'deleteContentBackward') {
      handleBackspace();
    }
  };

  // Mobile touch virtual keyboard input handler (for Android/iOS software keyboards)
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!val) return;
    for (let i = 0; i < val.length; i++) {
      processTypedChar(val[i]);
    }
    e.target.value = '';
  };

  // Expected next character for Virtual Keyboard highlight
  const currentExpectedChar = targetText[typedText.length] || '';

  // Caret Styles Mapping - Dynamically uses the user-selected accent color
  const caretClasses = useMemo(() => {
    switch (settings.caretStyle) {
      case 'block':
        return 'inset-0 -mx-[2px] bg-accent/85 rounded-xs animate-caret-pulse z-0 pointer-events-none shadow-[0_0_10px_rgba(var(--accent-rgb),0.5)]';
      case 'underline':
        return 'left-0 right-0 -bottom-[1px] h-[3.5px] bg-accent rounded-full animate-caret-blink shadow-[0_0_8px_var(--accent-color)] z-10 pointer-events-none';
      case 'pulse':
        return 'w-[3px] -left-[2px] top-[10%] h-[80%] bg-accent rounded-full animate-caret-pulse shadow-[0_0_14px_var(--accent-color)] z-10 pointer-events-none';
      case 'line':
        return 'w-[1.5px] -left-[1px] top-[10%] h-[80%] bg-accent animate-caret-blink shadow-[0_0_4px_var(--accent-color)] z-10 pointer-events-none';
      case 'bar':
      default:
        return 'w-[2.5px] -left-[1.5px] top-[10%] h-[80%] bg-accent rounded-full animate-caret-blink shadow-[0_0_8px_var(--accent-color)] z-10 pointer-events-none';
    }
  }, [settings.caretStyle]);

  // Words tokenization for clean line wrapping and Monkeytype-style line-by-line scrolling
  const wordsList = useMemo<WordToken[]>(() => {
    const rawWords = targetText.split(' ');
    let globalIndex = 0;
    return rawWords.map((w, wIdx) => {
      const startIndex = globalIndex;
      const letters = w.split('').map((char, charIdx) => ({
        char,
        index: startIndex + charIdx
      }));
      const hasSpace = wIdx < rawWords.length - 1;
      const spaceIndex = startIndex + w.length;
      const endIndex = hasSpace ? spaceIndex : Math.max(startIndex, spaceIndex - 1);
      globalIndex += w.length + (hasSpace ? 1 : 0);
      return {
        wordIndex: wIdx,
        startIndex,
        endIndex,
        letters,
        hasSpace,
        spaceIndex
      };
    });
  }, [targetText]);

  // Active word index based on cursor position
  const currentWordIndex = useMemo(() => {
    const len = typedText.length;
    for (let i = 0; i < wordsList.length; i++) {
      if (len <= wordsList[i].endIndex) {
        return i;
      }
    }
    return Math.max(0, wordsList.length - 1);
  }, [typedText.length, wordsList]);

  // Smoothly scroll lines up when user moves to a new word on a lower line
  useEffect(() => {
    if (!activeWordRef.current || !wordsWrapperRef.current) return;
    const wordEl = activeWordRef.current;
    const wrapperEl = wordsWrapperRef.current;

    const wordTop = wordEl.offsetTop - wrapperEl.offsetTop;
    const activeHeight = wordEl.offsetHeight || lineHeightPx;

    // If user is past line 1, scroll up so active line stays in view with context above & preview below
    if (wordTop > activeHeight * 0.8) {
      setScrollOffset(Math.max(0, wordTop - activeHeight));
    } else {
      setScrollOffset(0);
    }
  }, [currentWordIndex, targetText, lineHeightPx]);

  // Handle window resize to keep scroll offset accurately aligned
  useEffect(() => {
    const handleResize = () => {
      if (activeWordRef.current && wordsWrapperRef.current) {
        const wordTop = activeWordRef.current.offsetTop - wordsWrapperRef.current.offsetTop;
        const activeHeight = activeWordRef.current.offsetHeight || lineHeightPx;
        if (wordTop > activeHeight * 0.8) {
          setScrollOffset(Math.max(0, wordTop - activeHeight));
        } else {
          setScrollOffset(0);
        }
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [lineHeightPx]);

  // Previous best WPM for ghost pacing layer
  const previousBestWpm = useMemo(() => {
    const matching = results.filter(r => r.mode === mode);
    if (matching.length > 0) {
      return Math.max(...matching.map(r => r.wpm));
    }
    if (personalBestWpm > 0) return personalBestWpm;
    return 60; // Default gentle pacing baseline if no prior tests recorded
  }, [results, mode, personalBestWpm]);

  // Font size mapping for typing text (Responsive to small & short displays)
  const fontSizeClass = useMemo(() => {
    if (isSmallDisplay) {
      switch (settings.fontSize) {
        case 'sm': return 'text-base sm:text-lg leading-relaxed tracking-normal';
        case 'md': return 'text-lg sm:text-xl leading-relaxed tracking-normal';
        case 'xl': return 'text-2xl sm:text-3xl leading-relaxed tracking-normal';
        case 'lg':
        default: return 'text-xl sm:text-2xl leading-relaxed tracking-normal';
      }
    }
    switch (settings.fontSize) {
      case 'sm': return 'text-lg sm:text-xl md:text-2xl leading-relaxed tracking-normal';
      case 'md': return 'text-xl sm:text-2xl md:text-3xl leading-relaxed tracking-normal';
      case 'xl': return 'text-2xl sm:text-3xl md:text-4xl leading-relaxed tracking-normal';
      case 'lg':
      default: return 'text-xl sm:text-2xl md:text-3xl leading-relaxed tracking-normal';
    }
  }, [settings.fontSize, isSmallDisplay]);

  return (
    <div
      className={`w-full flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-135px)] px-2.5 sm:px-4 max-w-5xl mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        settings.showVirtualKeyboard ? 'py-1.5 sm:py-3' : 'py-6 sm:py-12'
      }`}
    >
      
      {/* If test is finished, render Results Screen */}
      {isTestFinished && finishedResult ? (
        <ResultsModal
          result={finishedResult}
          onRetry={() => resetTest(true)}
          onNewTest={() => resetTest(false)}
          onPracticeWeakKeys={() => {
            const keys = Object.keys(finishedResult.missedKeys);
            if (keys.length > 0) {
              // Generate custom drill words containing these keys
              const drill = keys.map(k => `${k}${k} ${k}e ${k}a ${k}o`).join(' ');
              setPracticeTargetWords(drill);
              resetTest(false);
            }
          }}
        />
      ) : (
        <div
          className={`w-full max-w-4xl flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            settings.showVirtualKeyboard
              ? 'translate-y-0'
              : 'translate-y-1 sm:translate-y-2'
          }`}
        >
          {/* Mode Selector and Controls Deck - Flush full-width row when Keyboard is ON; Symmetric 2-Up & 2-Down equal-sized pairs when Keyboard is OFF */}
          <div className={`w-full flex flex-col sm:flex-row items-stretch sm:items-start justify-between gap-2.5 sm:gap-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            settings.focusMode && isTestActive
              ? 'opacity-0 pointer-events-none max-h-0 py-0 mb-0 overflow-hidden border-transparent'
              : isTestActive
                ? `opacity-35 hover:opacity-100 ${settings.showVirtualKeyboard ? 'mb-2 sm:mb-2.5' : 'mb-5 sm:mb-7'}`
                : `opacity-100 ${settings.showVirtualKeyboard ? 'mb-2 sm:mb-2.5' : 'mb-5 sm:mb-7'}`
          }`}>
            
            {/* Left Side: 2 Feature Boxes (Identical size stacked Up & Down on Left when Keyboard is OFF; Side-by-Side when Keyboard is ON) */}
            <div className={`flex flex-col ${
              settings.showVirtualKeyboard
                ? 'lg:flex-row items-stretch lg:items-center gap-2'
                : 'items-stretch sm:items-start gap-2.5'
            } w-full sm:w-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}>
              
              {/* Top-Left Box (Mini-Box 1): Test Mode Selection */}
              <div className={`grid grid-cols-4 items-center gap-1 p-1.5 rounded-2xl bg-zinc-900/95 border border-zinc-800/90 shadow-md shrink-0 h-[42px] ${
                settings.showVirtualKeyboard ? 'w-full sm:w-[310px]' : 'w-full sm:w-[330px]'
              }`}>
                <button
                  onClick={() => { setMode('time'); setPracticeTargetWords(null); focusInput(); }}
                  className={`flex items-center justify-center gap-1.5 px-2 h-full rounded-xl text-[11px] sm:text-xs font-medium transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                    mode === 'time' && !practiceTargetWords
                      ? 'bg-zinc-800 text-white border border-zinc-700 shadow-xs font-semibold'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                  }`}
                  title="Timed speed test"
                >
                  <Clock className={`w-3.5 h-3.5 shrink-0 ${mode === 'time' && !practiceTargetWords ? 'text-accent' : ''}`} />
                  <span>Time</span>
                </button>

                <button
                  onClick={() => { setMode('words'); setPracticeTargetWords(null); focusInput(); }}
                  className={`flex items-center justify-center gap-1.5 px-2 h-full rounded-xl text-[11px] sm:text-xs font-medium transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                    mode === 'words' && !practiceTargetWords
                      ? 'bg-zinc-800 text-white border border-zinc-700 shadow-xs font-semibold'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                  }`}
                  title="Word count test"
                >
                  <FileText className={`w-3.5 h-3.5 shrink-0 ${mode === 'words' && !practiceTargetWords ? 'text-accent' : ''}`} />
                  <span>Words</span>
                </button>

                <button
                  onClick={() => { setMode('quote'); setPracticeTargetWords(null); focusInput(); }}
                  className={`flex items-center justify-center gap-1.5 px-2 h-full rounded-xl text-[11px] sm:text-xs font-medium transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                    mode === 'quote' && !practiceTargetWords
                      ? 'bg-zinc-800 text-white border border-zinc-700 shadow-xs font-semibold'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                  }`}
                  title="Quote transcription mode"
                >
                  <QuoteIcon className={`w-3.5 h-3.5 shrink-0 ${mode === 'quote' && !practiceTargetWords ? 'text-accent' : ''}`} />
                  <span>Quote</span>
                </button>

                <button
                  onClick={() => {
                    setMode('custom');
                    setIsCustomModalOpen(true);
                  }}
                  className={`flex items-center justify-center gap-1.5 px-2 h-full rounded-xl text-[11px] sm:text-xs font-medium transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                    mode === 'custom' || practiceTargetWords
                      ? 'bg-zinc-800 text-white border border-zinc-700 shadow-xs font-semibold'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                  }`}
                  title="Custom text drill"
                >
                  <Edit3 className={`w-3.5 h-3.5 shrink-0 ${mode === 'custom' || practiceTargetWords ? 'text-accent' : ''}`} />
                  <span>Custom</span>
                </button>
              </div>

              {/* Bottom-Left Box (Mini-Box 2): Exact same width & height as Top-Left Box */}
              {mode === 'time' && !practiceTargetWords && (
                <div className={`flex items-center justify-between gap-1 p-1.5 rounded-2xl bg-zinc-900/95 border border-zinc-800/90 shadow-md shrink-0 h-[42px] animate-in fade-in duration-150 ${
                  settings.showVirtualKeyboard ? 'w-full sm:w-[235px]' : 'w-full sm:w-[330px]'
                }`}>
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider px-2 shrink-0">Duration</span>
                  {([15, 30, 60, 120] as TimeOption[]).map(t => (
                    <button
                      key={t}
                      onClick={() => { setTimeOption(t); focusInput(); }}
                      className={`flex-1 h-full px-2 text-xs font-medium rounded-xl transition-all tabular-nums cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                        timeOption === t
                          ? 'bg-zinc-800 text-accent border border-zinc-700 font-bold shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                      }`}
                    >
                      {t}s
                    </button>
                  ))}
                </div>
              )}

              {mode === 'words' && !practiceTargetWords && (
                <div className={`flex items-center justify-between gap-1 p-1.5 rounded-2xl bg-zinc-900/95 border border-zinc-800/90 shadow-md shrink-0 h-[42px] animate-in fade-in duration-150 ${
                  settings.showVirtualKeyboard ? 'w-full sm:w-[235px]' : 'w-full sm:w-[330px]'
                }`}>
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider px-2 shrink-0">Count</span>
                  {([10, 25, 50, 100] as WordsOption[]).map(w => (
                    <button
                      key={w}
                      onClick={() => { setWordsOption(w); focusInput(); }}
                      className={`flex-1 h-full px-2 text-xs font-medium rounded-xl transition-all tabular-nums cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                        wordsOption === w
                          ? 'bg-zinc-800 text-accent border border-zinc-700 font-bold shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}

              {mode === 'quote' && !practiceTargetWords && (
                <div className={`flex items-center justify-between gap-1 p-1.5 rounded-2xl bg-zinc-900/95 border border-zinc-800/90 shadow-md shrink-0 h-[42px] animate-in fade-in duration-150 ${
                  settings.showVirtualKeyboard ? 'w-full sm:w-[235px]' : 'w-full sm:w-[330px]'
                }`}>
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider px-2 shrink-0">Length</span>
                  {(['short', 'medium', 'long'] as QuoteLength[]).map(ql => (
                    <button
                      key={ql}
                      onClick={() => { setQuoteLength(ql); focusInput(); }}
                      className={`flex-1 h-full px-2 text-xs font-medium rounded-xl capitalize transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                        quoteLength === ql
                          ? 'bg-zinc-800 text-accent border border-zinc-700 font-bold shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                      }`}
                    >
                      {ql}
                    </button>
                  ))}
                </div>
              )}

              {(mode === 'custom' || practiceTargetWords) && (
                <div className={`flex items-center justify-between gap-1 p-1.5 rounded-2xl bg-zinc-900/95 border border-zinc-800/90 shadow-md shrink-0 h-[42px] animate-in fade-in duration-150 ${
                  settings.showVirtualKeyboard ? 'w-full sm:w-[235px]' : 'w-full sm:w-[330px]'
                }`}>
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider px-2 shrink-0">Custom</span>
                  <button
                    onClick={() => setIsCustomModalOpen(true)}
                    className="flex-1 h-full flex items-center justify-center gap-1.5 px-3 text-xs font-medium rounded-xl bg-zinc-800 text-accent border border-zinc-700 hover:bg-zinc-750 transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Text</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Side: 2 Feature Boxes (Identical size stacked Up & Down on Right when Keyboard is OFF; Side-by-Side when Keyboard is ON) */}
            <div className={`flex flex-col ${
              settings.showVirtualKeyboard
                ? 'lg:flex-row items-stretch lg:items-center justify-end gap-2'
                : 'items-stretch sm:items-end justify-start gap-2.5'
            } w-full sm:w-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}>
              
              {/* Top-Right Box (Mini-Box 3): Modifiers (Punctuation & Numbers) */}
              <div className={`grid grid-cols-2 items-center gap-1 p-1.5 rounded-2xl bg-zinc-900/95 border border-zinc-800/90 shadow-md shrink-0 h-[42px] ${
                settings.showVirtualKeyboard ? 'w-full sm:w-[155px]' : 'w-full sm:w-[280px]'
              }`}>
                <button
                  onClick={() => {
                    if (mode === 'quote') setMode('time');
                    setPracticeTargetWords(null);
                    setHasPunctuation(p => !p);
                    focusInput();
                  }}
                  className={`flex items-center justify-center px-2 h-full text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                    hasPunctuation && mode !== 'quote' && !practiceTargetWords
                      ? 'bg-zinc-800 text-accent border border-zinc-700 font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                  }`}
                  title="Toggle punctuation marks"
                >
                  @ punct
                </button>
                <button
                  onClick={() => {
                    if (mode === 'quote') setMode('time');
                    setPracticeTargetWords(null);
                    setHasNumbers(n => !n);
                    focusInput();
                  }}
                  className={`flex items-center justify-center px-2 h-full text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap touch-manipulation active:scale-95 ${
                    hasNumbers && mode !== 'quote' && !practiceTargetWords
                      ? 'bg-zinc-800 text-accent border border-zinc-700 font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                  }`}
                  title="Toggle number digits"
                >
                  # numbers
                </button>
              </div>

              {/* Bottom-Right Box (Mini-Box 4): Exact same width & height as Top-Right Box when Keyboard is OFF */}
              <div className={`grid grid-cols-3 items-center gap-1 p-1.5 rounded-2xl bg-zinc-900/95 border border-zinc-800/90 shadow-md shrink-0 h-[42px] ${
                settings.showVirtualKeyboard ? 'w-full sm:w-[250px]' : 'w-full sm:w-[280px]'
              }`}>
                {/* Virtual Keyboard Toggle */}
                <button
                  onClick={() => updateSettings({ showVirtualKeyboard: !settings.showVirtualKeyboard })}
                  className={`flex items-center justify-center gap-1.5 px-2 h-full rounded-xl border text-xs font-medium transition-all cursor-pointer touch-manipulation active:scale-95 ${
                    settings.showVirtualKeyboard
                      ? 'text-accent bg-zinc-800 border-zinc-700 font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border-transparent'
                  }`}
                  title="Toggle visual keyboard"
                >
                  <KeyboardIcon className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[11px]">Keyboard</span>
                </button>

                {/* Focus Mode Toggle */}
                <button
                  onClick={() => updateSettings({ focusMode: !settings.focusMode })}
                  className={`flex items-center justify-center gap-1.5 px-2 h-full rounded-xl transition-all cursor-pointer text-xs font-medium border touch-manipulation active:scale-95 ${
                    settings.focusMode
                      ? 'text-accent bg-zinc-800 border-zinc-700 font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border-transparent'
                  }`}
                  title={settings.focusMode ? 'Focus Mode active' : 'Enable Focus Mode'}
                >
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[11px]">Focus</span>
                </button>

                {/* Quick Restart */}
                <button
                  onClick={() => resetTest(false)}
                  className="flex items-center justify-center gap-1.5 px-2 h-full rounded-xl text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent transition-all cursor-pointer touch-manipulation active:scale-95"
                  title="Restart test"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="text-[11px]">Restart</span>
                </button>
              </div>

            </div>
          </div>

          {/* Active Custom Words Banner */}
          {practiceTargetWords && (
            <div className="flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 animate-in fade-in">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Targeted drill active</span>
              <button
                onClick={() => {
                  setPracticeTargetWords(null);
                  resetTest(false);
                }}
                className="underline font-semibold ml-1 hover:text-amber-900 dark:hover:text-amber-100 cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}

          {/* Live Telemetry Bar - Hides in Focus Mode during active typing */}
          <div className={`w-full flex items-center justify-between px-2 text-xs font-medium text-zinc-400 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            settings.focusMode && isTestActive
              ? 'opacity-0 pointer-events-none max-h-0 mb-0 overflow-hidden'
              : `opacity-100 ${settings.showVirtualKeyboard ? 'mb-1.5 sm:mb-2' : 'mb-2.5 sm:mb-3.5'}`
          }`}>
            <div className="flex items-center gap-3 sm:gap-5 tabular-nums text-[11px] sm:text-xs">
              {mode === 'time' && (
                <div className="flex items-center gap-1">
                  <span className="text-zinc-500">Time:</span>
                  <span className="text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200">
                    {isTestActive ? liveStats.remainingTime : timeOption}s
                  </span>
                </div>
              )}

              {mode === 'words' && (
                <div className="flex items-center gap-1">
                  <span className="text-zinc-500">Words:</span>
                  <span className="text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200">
                    {typedText.trim().split(/\s+/).filter(Boolean).length} / {wordsOption}
                  </span>
                </div>
              )}

              {isTestActive && (
                <>
                  <div className="flex items-center gap-1">
                    <span className="text-zinc-500">WPM:</span>
                    <span className="text-xs sm:text-sm font-extrabold text-accent">
                      {liveStats.wpm}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-zinc-500">Acc:</span>
                    <span className="text-xs sm:text-sm font-bold text-emerald-400">
                      {liveStats.accuracy}%
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Ghost Pacing Target Indicator */}
            <div className="text-[10px] sm:text-[11px] text-zinc-500 flex items-center gap-1">
              <span>PB:</span>
              <span className="font-semibold text-zinc-400">{previousBestWpm} WPM</span>
            </div>
          </div>

          {/* Unified Stage: Typing Board & Keyboard Board matched at exact same width AND exact same height when Keyboard is ON */}
          <div className="w-full flex flex-col items-stretch">
            {/* Centered Distraction-Free Linear Typing Board */}
            <div
              onClick={focusInput}
              className={`relative w-full flex flex-col justify-center rounded-2xl sm:rounded-3xl ${
                !settings.showVirtualKeyboard
                  ? 'h-[225px] sm:h-[260px] px-4 sm:px-7 md:px-10'
                  : isSmallDisplay
                    ? 'h-[195px] sm:h-[225px] px-3 sm:px-5'
                    : 'h-[220px] sm:h-[245px] md:h-[265px] px-4 sm:px-6 md:px-8'
              } cursor-pointer select-none bg-zinc-950/90 border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-2xl backdrop-blur-md group overflow-hidden ${
                isInputFocused 
                  ? 'border-zinc-800/90 ring-1 ring-zinc-800/60' 
                  : 'border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              {/* Blurry state overlay if cursor is not inside the practice box */}
              {!isInputFocused && (
                <div 
                  onClick={focusInput}
                  className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-zinc-950/50 backdrop-blur-[3px] rounded-2xl sm:rounded-3xl cursor-pointer animate-in fade-in duration-200 p-4 text-center touch-manipulation"
                >
                  <div className="flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 py-2 sm:py-2.5 rounded-2xl bg-zinc-900 border border-zinc-700/80 text-zinc-100 shadow-2xl hover:border-accent hover:bg-zinc-850 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group">
                    <MousePointerClick className="w-4 h-4 text-accent group-hover:scale-110 transition-transform" />
                    <span className="text-xs sm:text-sm font-semibold tracking-wide">Tap or click here to start typing</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-zinc-400 mt-1.5 font-mono">or tap anywhere to focus keyboard</span>
                </div>
              )}

              {/* Transparent Input covering the typing stage on mobile/desktop */}
              <input
                ref={inputRef}
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                inputMode="text"
                enterKeyHint="done"
                aria-label="Typing test input"
                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-text touch-manipulation text-base"
                onKeyDown={handleKeyDown}
                onChange={handleInputChange}
                onBeforeInput={handleBeforeInput}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                tabIndex={0}
              />

              {/* Distraction-Free Natural Typing View (Monkeytype-grade wrap & smooth line scroll) */}
              <div
                ref={textContainerRef}
                className={`relative overflow-hidden select-none font-normal transition-all duration-300 w-full px-2 sm:px-4 ${
                  !isInputFocused ? 'filter blur-[5px] opacity-25 pointer-events-none select-none' : 'filter-none opacity-100'
                } ${fontSizeClass}`}
                style={{
                  fontFamily: 'var(--font-custom)',
                  height: `${lineHeightPx * 3}px`,
                  maskImage: scrollOffset > 8
                    ? 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 82%, transparent 100%)'
                    : 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 82%, transparent 100%)',
                  WebkitMaskImage: scrollOffset > 8
                    ? 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 82%, transparent 100%)'
                    : 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 82%, transparent 100%)'
                }}
              >
                <div
                  ref={wordsWrapperRef}
                  className="w-full flex flex-wrap items-center justify-start content-start transition-transform duration-200 ease-out will-change-transform py-1"
                  style={{
                    transform: `translate3d(0, -${scrollOffset}px, 0)`
                  }}
                >
                  {wordsList.map((wordObj) => {
                    const isCurrentWord = wordObj.wordIndex === currentWordIndex;
                    const typedLen = typedText.length;
                    const wordTyped =
                      typedLen <= wordObj.startIndex
                        ? ''
                        : typedText.slice(wordObj.startIndex, wordObj.endIndex + 1);
                    const caretIndexInWord =
                      isCurrentWord && typedLen >= wordObj.startIndex && typedLen <= wordObj.endIndex
                        ? typedLen - wordObj.startIndex
                        : -1;

                    return (
                      <WordItem
                        key={wordObj.wordIndex}
                        wordObj={wordObj}
                        isCurrentWord={isCurrentWord}
                        wordTyped={wordTyped}
                        caretIndexInWord={caretIndexInWord}
                        highlightErrors={settings.highlightErrors}
                        caretStyle={settings.caretStyle}
                        caretClasses={caretClasses}
                        activeWordRef={activeWordRef}
                      />
                    );
                  })}

                  {/* Trailing caret if end reached on current test */}
                  {typedText.length >= targetText.length && (
                    <span className="relative inline-block w-[2px] h-[1em]">
                      <span className={`absolute ${caretClasses}`} />
                    </span>
                  )}
                </div>
              </div>

              {/* Author Attribution for Quote Mode */}
              {activeQuote && (
                <div className="mt-1.5 pt-1.5 border-t border-zinc-100 dark:border-zinc-800/60 text-right">
                  <span className="text-xs italic text-zinc-400">— {activeQuote.author}</span>
                </div>
              )}

              {/* Subtle Hint on Idle when focused */}
              {isInputFocused && !isTestActive && typedText.length === 0 && (
                <div className="absolute inset-x-0 bottom-2 text-center pointer-events-none">
                  <span className="text-[10px] sm:text-[11px] text-zinc-500 tracking-wide font-medium">
                    Start typing to begin test · timer starts on first key
                  </span>
                </div>
              )}
            </div>

            {/* Interactive Virtual Keyboard Board — Exact same width AND height as Typing Board when Keyboard is ON */}
            <div
              aria-hidden={!settings.showVirtualKeyboard}
              className={`w-full grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                settings.showVirtualKeyboard
                  ? 'grid-rows-[1fr] opacity-100 translate-y-0 mt-2.5 sm:mt-3'
                  : 'grid-rows-[0fr] opacity-0 -translate-y-2 pointer-events-none mt-0'
              }`}
            >
              <div className="overflow-hidden min-h-0">
                <div
                  className={`w-full ${
                    isSmallDisplay
                      ? 'h-[195px] sm:h-[225px]'
                      : 'h-[220px] sm:h-[245px] md:h-[265px]'
                  }`}
                >
                  <VirtualKeyboard
                    expectedKey={currentExpectedChar}
                    activeKeyPressed={lastKeyPressed}
                    compact={isSmallDisplay}
                    onKeyPress={handleVirtualKeyPress}
                  />
                </div>
              </div>
            </div>

            {/* Quick Shortcuts & Mobile Controls */}
            <div
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                settings.showVirtualKeyboard ? 'mt-2 sm:mt-2.5' : 'mt-4 sm:mt-5'
              }`}
            >
              <button
                onClick={() => resetTest(false)}
                className="sm:hidden flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white active:scale-95 transition-all shadow-xs cursor-pointer touch-manipulation"
              >
                <RotateCcw className="w-3.5 h-3.5 text-accent" />
                <span>Restart Test</span>
              </button>
              <span className="text-[11px] text-zinc-400/80 font-mono hidden sm:inline">
                tab + enter — restart test · esc — reset
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Custom Text Modal */}
      <CustomTextModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        onApply={(text) => {
          setCustomTextString(text);
          setMode('custom');
          setPracticeTargetWords(null);
          resetTest(false);
        }}
      />
    </div>
  );
};
