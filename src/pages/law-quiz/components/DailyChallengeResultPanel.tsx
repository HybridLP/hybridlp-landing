import { Link } from "react-router-dom";
import { BookOpen, CheckCircle2, RotateCcw, Share2, XCircle } from "lucide-react";
import type { DailyChallengeResult } from "../../../services/quizService";

interface Props {
  result: DailyChallengeResult;
  copied: boolean;
  onShare: () => void;
  onBack: () => void;
}

export default function DailyChallengeResultPanel({ result, copied, onShare, onBack }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-2xl p-5 md:p-6 border space-y-4 bg-[#0F1B33]/75 ${
        result.isCorrect ? "border-green-500/30" : "border-red-500/30"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {result.isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 text-red-400 shrink-0" />
          )}
          <h3 className="font-semibold text-base md:text-lg text-white inter-font">
            {result.isCorrect
              ? `Correct! Option ${result.correctOption} is right.`
              : `Correct answer: Option ${result.correctOption}.`}
          </h3>
        </div>
        <button
          type="button"
          onClick={onShare}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DED08A] hover:underline cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copied ? "Link Copied!" : "Challenge a Friend"}</span>
        </button>
      </div>

      <p className="text-xs sm:text-sm text-gray-300 bg-[#000A1D]/70 border border-white/10 rounded-xl p-3.5 leading-relaxed">
        <strong className="text-[#DED08A]">Authority / Explanation:</strong> {result.explanation}
      </p>

      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#DED08A] flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" /> Verified Authorities
        </p>
        <ul className="space-y-1 text-xs sm:text-sm text-gray-300 list-disc list-inside">
          {result.authorities.map((auth) => (
            <li key={auth}>{auth}</li>
          ))}
        </ul>
      </div>

      {/* HybridLP Marketing Prompt */}
      <div className="bg-[#000A1D]/80 border border-[#B89900]/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          <strong className="text-white">Facing a legal issue like this?</strong> Speak with verified Nigerian lawyers or manage your case online with HybridLP.
        </p>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/book-consultation"
            className="px-4 py-2 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white text-xs font-semibold hover:opacity-90"
          >
            Consult a Lawyer
          </Link>
          <Link
            to="/quick-service"
            className="px-4 py-2 rounded-lg border border-[#DED08A]/50 text-[#DED08A] text-xs font-semibold hover:bg-[#B89900]/10"
          >
            Legal Services
          </Link>
        </div>
      </div>

      <div className="pt-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-gray-300 text-sm font-medium hover:bg-white/5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Back to Quiz Setup</span>
        </button>
      </div>
    </div>
  );
}
