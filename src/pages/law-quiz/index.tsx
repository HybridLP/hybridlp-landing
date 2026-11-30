import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import bgProp from "../../assets/bg-property.png";
import SEO from "../../components/widgets/seo";
import {
  quizService,
  type QuizQuestion,
  type QuizSubmitResponse,
} from "../../services/quizService";
import QuizSetup from "./components/QuizSetup";
import QuizPlay from "./components/QuizPlay";
import QuizResults from "./components/QuizResults";

export default function LawQuizPage() {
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
  }, []);

  useEffect(() => {
    if (!sessionId || result) return;
    const timer = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [sessionId, result]);

  const handleStart = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await quizService.start({
        count: questionCount,
        subject: selectedSubject,
        excludeIds: recentIds,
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
        title="Nigerian Law Students Quiz | HybridLP"
        description="Test your mastery of Nigerian Constitutional Law, Evidence Act 2011, CAMA 2020, Criminal Law, Land Use Act & RPC."
        canonical="https://hybridlp.com/law-quiz"
      />
      <img src={bgProp} alt="" className="pointer-events-none hidden lg:block absolute top-[8%] left-12 opacity-15" />
      <img src={bgProp} alt="" className="pointer-events-none hidden lg:block absolute top-[25%] right-12 rotate-180 opacity-15" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10 mt-4">
           <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold inter-font mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-[#DED08A] to-white leading-tight">
            Nigerian Law Students Quiz
          </h1>
          <p className="text-gray-300 text-base md:text-lg lato-regular max-w-2xl mx-auto leading-relaxed">
            Sharpen your LL.B. and Nigerian Law School readiness with unpredictable, cryptographically shuffled questions across core Nigerian statutes and case law.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {result ? (
          <QuizResults
            result={result}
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
            selectedSubject={selectedSubject}
            questionCount={questionCount}
            loading={loading}
            onSubjectChange={setSelectedSubject}
            onCountChange={setQuestionCount}
            onStart={handleStart}
          />
        )}
      </div>
    </main>
  );
}
