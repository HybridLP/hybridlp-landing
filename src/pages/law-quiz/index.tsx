import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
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
import { QUIZ_STRUCTURED_DATA } from "./quizStructuredData";

export default function LawQuizPage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get("mode") === "daily";
  const initialDay = Math.max(1, Number(searchParams.get("day")) || 1);
  const initialSubject = searchParams.get("subject") || "all";
  const rawCount = Number(searchParams.get("count"));
  const initialCount = [5, 10, 25, 50].includes(rawCount) ? rawCount : 10;

  const [dailyMode, setDailyMode] = useState<boolean>(initialMode);
  const [dailyChallenges, setDailyChallenges] = useState<DailyChallenge[]>([]);
  const [activeDay, setActiveDay] = useState<number>(initialDay);
  const [dailyLoading, setDailyLoading] = useState<boolean>(false);
  const [dailyResults, setDailyResults] = useState<Record<number, DailyChallengeResult>>({});

  const [subjects, setSubjects] = useState<string[]>([]);
  const [totalBank, setTotalBank] = useState<number>(250);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubject);
  const [questionCount, setQuestionCount] = useState<number>(initialCount);
  const [username, setUsername] = useState("");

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

    setDailyLoading(true);
    quizService.getDailyChallenges().then((daily) => {
      setDailyChallenges(daily.challenges);
      if (!searchParams.get("day")) setActiveDay(daily.activeDay);
    }).catch(() => {}).finally(() => setDailyLoading(false));
  }, []);

  useEffect(() => {
    if (!sessionId || result || dailyMode) return;
    const timer = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [sessionId, result, dailyMode]);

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
    const trimmedUsername = username.trim();
    if (!trimmedUsername) {
      setError("Enter a username before starting the quiz.");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const data = await quizService.start({
        count: questionCount,
        subject: selectedSubject,
        excludeIds: recentIds,
        username: trimmedUsername,
      });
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
        title="Nigerian Law Quiz & Daily Legal Challenge"
        description="Explore Nigerian law for everyday citizens, law students, and practitioners — test your rights, Police Act 2020, CFRN 1999, tenancy, contracts, Evidence Act, CAMA 2020 & Daily Legal Challenges."
        keywords="Nigerian law quiz, know your rights Nigeria, Hybrid LP Daily Legal Challenge, Police Act 2020, ACJA 2015, Evidence Act 2011, CAMA 2020, Nigerian Law School"
        canonical="https://hybridlp.com/law-quiz"
        ogImage="https://hybridlp.com/og-law-quiz.png"
        ogImageAlt="HybridLP Nigerian Law Quiz & Daily Legal Challenge preview"
        structuredData={QUIZ_STRUCTURED_DATA}
      />
      <img src={bgProp} alt="" aria-hidden="true" className="pointer-events-none hidden lg:block absolute top-[8%] left-12 opacity-15" />
      <img src={bgProp} alt="" aria-hidden="true" className="pointer-events-none hidden lg:block absolute top-[25%] right-12 rotate-180 opacity-15" />

      <div className="max-w-4xl mx-auto relative z-10">
        <header className="text-center mb-10 mt-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold inter-font mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-[#DED08A] to-white leading-tight">
            HybridLP Law Quiz
          </h1>
          <p className="text-gray-300 text-base md:text-lg lato-regular max-w-2xl mx-auto leading-relaxed">
            Built for everyone who wants to understand the law — test everyday citizen rights and Nigerian legal principles with unpredictable, cryptographically shuffled questions and Daily Legal Challenges.
          </p>
        </header>

        {error && (
          <div role="alert" className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {dailyMode ? (
          <DailyChallengeCard
            challenges={dailyChallenges}
            activeDay={activeDay}
            loading={dailyLoading}
            submitting={loading}
            resultsByDay={dailyResults}
            onSelectDay={(d) => { setError(null); setActiveDay(d); }}
            onSubmitAnswer={handleDailySubmit}
            onBack={() => { setError(null); setDailyMode(false); }}
          />
        ) : result ? (
          <QuizResults
            result={result}
            selectedSubject={selectedSubject}
            onPlayAgain={handleStart}
            onChangeSetup={() => {
              setSessionId(null);
              setResult(null);
            }}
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
            dailyCount={dailyChallenges.length}
            selectedSubject={selectedSubject}
            questionCount={questionCount}
            username={username}
            loading={loading}
            onSubjectChange={setSelectedSubject}
            onCountChange={setQuestionCount}
            onUsernameChange={setUsername}
            onStart={handleStart}
            onOpenDaily={() => { setError(null); setDailyMode(true); }}
          />
        )}
      </div>
    </main>
  );
}
