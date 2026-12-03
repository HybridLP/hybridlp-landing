import { BookOpen, CheckCircle2, Share2, XCircle } from "lucide-react";
import type { DailyChallengeResult } from "../../../services/quizService";

interface Props {
  result: DailyChallengeResult;
  copied: boolean;
  onShare: () => void;
}

export default function DailyChallengeResultPanel({ result, copied, onShare }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-xl p-5 md:p-6 border space-y-3 ${
        result.isCorrect
          ? "bg-emerald-950/35 border-emerald-500/40"
          : "bg-[#000A1D]/85 border-[#B89900]/50"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {result.isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 text-red-400 shrink-0" />
          )}
          <h3 className="font-bold text-base md:text-lg text-[#FAF8F3] inter-font">
            {result.isCorrect
              ? `Correct! Answer ${result.correctOption} is right.`
              : `The correct answer is ${result.correctOption}.`}
          </h3>
        </div>
        <button
          type="button"
          onClick={onShare}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DED08A] hover:underline cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copied ? "Copied" : "Share"}</span>
        </button>
      </div>

      <p className="text-sm text-[#FAF8F3]/90 leading-relaxed">{result.explanation}</p>

      <div className="pt-2 border-t border-white/10">
        <p className="text-xs font-bold uppercase tracking-wider text-[#DED08A] flex items-center gap-1.5 mb-2">
          <BookOpen className="w-3.5 h-3.5" /> Verified Nigerian Authorities
        </p>
        <ul className="space-y-1 text-xs sm:text-sm text-gray-300 list-disc list-inside">
          {result.authorities.map((auth) => (
            <li key={auth}>{auth}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
