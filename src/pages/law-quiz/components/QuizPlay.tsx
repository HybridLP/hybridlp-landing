import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import type { QuizQuestion } from "../../../services/quizService";

interface Props {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<string, string>;
  elapsedSeconds: number;
  submitting: boolean;
  onSelectAnswer: (questionId: string, optionId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

function formatTime(secs: number) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function QuizPlay({
  questions,
  currentIndex,
  answers,
  elapsedSeconds,
  submitting,
  onSelectAnswer,
  onPrev,
  onNext,
  onSubmit,
}: Props) {
  const q = questions[currentIndex];
  if (!q) return null;

  const selectedOption = answers[q.id];
  const answeredCount = Object.keys(answers).length;
  const isLast = currentIndex === questions.length - 1;
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="bg-[#0F1B33]/80 backdrop-blur-sm border border-[#B89900]/25 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6 lato-regular">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-gray-300">
        <span className="font-semibold text-[#DED08A] uppercase tracking-wider">
          {q.subject}
        </span>
        <div className="flex items-center gap-4">
          <span className="text-gray-400">
            Question {currentIndex + 1} of {questions.length} · {answeredCount} answered
          </span>
          <span className="inline-flex items-center gap-1.5 text-gray-200 font-mono">
            <Clock className="w-4 h-4 text-[#B89900]" />
            {formatTime(elapsedSeconds)}
          </span>
        </div>
      </div>

      <div className="w-full h-1 bg-[#000A1D] rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-[#C8A702] to-[#DED08A] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2 className="text-lg md:text-2xl font-semibold text-white inter-font leading-relaxed">
        {q.question}
      </h2>

      <div className="space-y-3">
        {q.options.map((opt) => {
          const active = selectedOption === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectAnswer(q.id, opt.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                active
                  ? "bg-[#1D1D1D] border-l-4 border-[#DED08A] text-white"
                  : "bg-[#000A1D]/60 border-white/10 text-gray-300 hover:border-[#B89900]/40"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#B89900] text-black"
                    : "bg-[#15233F] text-gray-300 border border-white/10"
                }`}
              >
                {opt.id}
              </span>
              <span className="text-sm md:text-base leading-relaxed pt-0.5">{opt.text}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-3">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-gray-300 text-sm font-medium hover:bg-white/5 disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>

        {isLast ? (
          <button
            type="button"
            disabled={submitting}
            onClick={onSubmit}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white text-sm font-semibold hover:opacity-90 cursor-pointer disabled:opacity-60"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{submitting ? "Grading..." : "Submit Quiz"}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white text-sm font-semibold hover:opacity-90 cursor-pointer"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
