import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import bgProp from "../../assets/bg-property.png";
import SEO from "../../components/widgets/seo";
import {
  quizService,
  type DailyChallenge,
  type DailyChallengeResult,
  type QuizQuestion,
  type QuizSubmitResponse,
} from "../../services/quizService";
import DailyChallengeCard from "./components/DailyChallengeCard";
import QuizSetup from "./components/QuizSetup";
import QuizPlay from "./components/QuizPlay";
import QuizResults from "./components/QuizResults";
import QuizSeoSection from "./components/QuizSeoSection";
import { QUIZ_STRUCTURED_DATA } from "./quizStructuredData";

export default function LawQuizPage() {
  const [mode, setMode] = useState<"daily" | "practice">("daily");
  const [dailyChallenges, setDailyChallenges] = useState<DailyChallenge[]>([]);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [dailyLoading, setDailyLoading] = useState<boolean>(true);
  const [dailyResults, setDailyResults] = useState<Record<number, DailyChallengeResult>>({});

  const [subjects, setSubjects] = useState<string[]>([]);
  const [totalBank, setTotalBank] = useState<number>(40);
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [questionCount, setQuestionCount] = useState<number>(10);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [result, setResult] = useState<QuizSubmitResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    quizService.getMeta().then((meta) => {
      setSubjects(meta.subjects);
      setTotalBank(meta.totalQuestions);
    }).catch(() => {});

    quizService.getDailyChallenges().then((daily) => {
      setDailyChallenges(daily.challenges);
      setActiveDay(daily.activeDay);
    }).catch(() => {
      setError("Could not load Daily Legal Challenge.");
    }).finally(() => setDailyLoading(false));
  }, []);

  useEffect(() => {
    if (!sessionId || result || mode !== "practice") return;
    const timer = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [sessionId, result, mode]);

  const handleDailySubmit = async (dayNumber: number, selectedOption: string) => {
    setError(null);
    setLoading(true);
    try {
      const graded = await quizService.submitDailyChallenge({ dayNumber, selectedOption });
      setDailyResults((prev) => ({ ...prev, [dayNumber]: graded }));
    } catch (err: any) {
      setError(err?.friendlyMessage || err?.response?.data?.error || "Could not submit daily answer.");
    } finally {
      setLoading(false);
    }
  };

  const handleStart = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await quizService.start({ count: questionCount, subject: selectedSubject, excludeIds: recentIds });
      setSessionId(data.sessionId);
      setQuestions(data.questions);
      setRecentIds(data.questions.map((q) => q.id));
      setCurrentIndex(0);
      setAnswers({});
      setElapsedSeconds(0);
      setResult(null);
    } catch (err: any) {
      setError(err?.friendlyMessage || err?.response?.data?.error || "Could not start quiz.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!sessionId) return;
    setError(null);
    setLoading(true);
    try {
      const graded = await quizService.submit({ sessionId, answers });
      setResult(graded);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setError(err?.friendlyMessage || err?.response?.data?.error || "Could not submit quiz.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative text-white bg-[#000A1D] pt-28 pb-20 px-4 md:px-8 lg:px-16 xl:px-32 overflow-hidden">
      <SEO
        title="Daily Legal Challenge & Nigerian Law Quiz"
        description="Test your knowledge of Nigerian law with Hybrid LP's Daily Legal Challenge and Bar & LL.B. quiz covering the 1999 CFRN, Police Act 2020, ACJA 2015, Evidence Act & CAMA 2020."
        keywords="Hybrid LP Daily Legal Challenge, Nigerian law quiz, Police Act 2020 Section 36, arrest in lieu Nigeria, Nigerian Law School bar prep, ACJA 2015, 1999 Constitution Nigeria"
        canonical="https://hybridlp.com/law-quiz"
        structuredData={QUIZ_STRUCTURED_DATA}
      />
      <img src={bgProp} alt="" aria-hidden="true" className="pointer-events-none hidden lg:block absolute top-[8%] left-12 opacity-15" />
      <img src={bgProp} alt="" aria-hidden="true" className="pointer-events-none hidden lg:block absolute top-[25%] right-12 rotate-180 opacity-15" />

      <div className="max-w-4xl mx-auto relative z-10">
        <header className="text-center mb-8 mt-4">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#DED08A] mb-3">
            Hybrid LP &middot; One Day. One Question. One Legal Lesson.
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold inter-font mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#FAF8F3] via-[#DED08A] to-[#FAF8F3] leading-tight">
            Daily Legal Challenge &amp; Nigerian Law Quiz
          </h1>
          <p className="text-gray-300 text-base md:text-lg lato-regular max-w-2xl mx-auto leading-relaxed">
            Know your rights. Understand the law. Protect your future with verified Nigerian statutory authorities.
          </p>
        </header>

        <div role="tablist" aria-label="Quiz modes" className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "daily"}
            onClick={() => { setError(null); setMode("daily"); }}
            className={`px-6 py-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
              mode === "daily"
                ? "bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white border-[#DED08A] shadow-lg"
                : "bg-[#0F1B33]/80 text-gray-300 border-white/15 hover:border-[#B89900]/50"
            }`}
          >
            Daily Legal Challenge
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "practice"}
            onClick={() => { setError(null); setMode("practice"); }}
            className={`px-6 py-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
              mode === "practice"
                ? "bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white border-[#DED08A] shadow-lg"
                : "bg-[#0F1B33]/80 text-gray-300 border-white/15 hover:border-[#B89900]/50"
            }`}
          >
            Law Students Practice Quiz ({totalBank} Qs)
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {mode === "daily" ? (
          <DailyChallengeCard
            challenges={dailyChallenges}
            activeDay={activeDay}
            loading={dailyLoading}
            submitting={loading}
            resultsByDay={dailyResults}
            onSelectDay={(d) => { setError(null); setActiveDay(d); }}
            onSubmitAnswer={handleDailySubmit}
          />
        ) : result ? (
          <QuizResults
            result={result}
            onPlayAgain={handleStart}
            onChangeSetup={() => { setSessionId(null); setResult(null); }}
          />
        ) : sessionId ? (
          <QuizPlay
            questions={questions}
            currentIndex={currentIndex}
            answers={answers}
            elapsedSeconds={elapsedSeconds}
            submitting={loading}
            onSelectAnswer={(qId, optId) => setAnswers((p) => ({ ...p, [qId]: optId }))}
            onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            onNext={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
            onSubmit={handleSubmit}
          />
        ) : (
          <QuizSetup
            subjects={subjects}
            totalQuestions={totalBank}
            selectedSubject={selectedSubject}
            questionCount={questionCount}
            loading={loading}
            onSubjectChange={setSelectedSubject}
            onCountChange={setQuestionCount}
            onStart={handleStart}
          />
        )}

        <QuizSeoSection />
      </div>
    </main>
  );
}
