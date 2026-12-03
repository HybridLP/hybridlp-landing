import { useState } from "react";
import { ArrowLeft, CheckCircle2, Share2 } from "lucide-react";
import type { DailyChallenge, DailyChallengeResult } from "../../../services/quizService";
import { buildQuizShareUrl, shareQuizContent } from "../shareQuiz";
import DailyChallengeResultPanel from "./DailyChallengeResultPanel";

interface Props {
  challenges: DailyChallenge[];
  activeDay: number;
  loading: boolean;
  submitting: boolean;
  resultsByDay: Record<number, DailyChallengeResult>;
  onSelectDay: (dayNumber: number) => void;
  onSubmitAnswer: (dayNumber: number, selectedOption: string) => Promise<void>;
  onBack: () => void;
}

export default function DailyChallengeCard({
  challenges,
  activeDay,
  loading,
  submitting,
  resultsByDay,
  onSelectDay,
  onSubmitAnswer,
  onBack,
}: Props) {
  const [selectedByDay, setSelectedByDay] = useState<Record<number, string>>({});
  const [copied, setCopied] = useState(false);

  const current = challenges.find((c) => c.dayNumber === activeDay) ?? challenges[0];
  const result = current ? resultsByDay[current.dayNumber] : undefined;
  const selected = current ? selectedByDay[current.dayNumber] ?? "" : "";

  const handleShare = async () => {
    if (!current) return;
    const url = buildQuizShareUrl({ mode: "daily", day: current.dayNumber });
    const status = await shareQuizContent({
      title: `HybridLP Daily Legal Challenge • Day ${current.code}`,
      text: `HybridLP Daily Legal Challenge • Day ${current.code} (${current.theme})\n\n${current.scenario}\n\n${current.promptTitle}\nThink you know Nigerian law? Answer here:`,
      url,
    });
    if (status === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading && challenges.length === 0) {
    return (
      <div className="bg-[#0F1B33]/80 backdrop-blur-sm border border-[#B89900]/25 rounded-2xl p-6 md:p-10 shadow-2xl text-center text-gray-300 lato-regular">
        Loading Daily Legal Challenge...
      </div>
    );
  }

  if (!current) {
    return (
      <div className="bg-[#0F1B33]/80 backdrop-blur-sm border border-[#B89900]/25 rounded-2xl p-6 md:p-10 shadow-2xl text-center text-gray-300 space-y-4 lato-regular">
        <p>Daily Legal Challenges are unavailable right now.</p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-gray-300 text-sm hover:bg-white/5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Quiz Setup
        </button>
      </div>
    );
  }

  return (
    <article
      aria-labelledby="daily-challenge-heading"
      className="bg-[#0F1B33]/80 backdrop-blur-sm border border-[#B89900]/25 rounded-2xl p-6 md:p-10 shadow-2xl space-y-6 lato-regular"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-gray-300">
        <span className="font-semibold text-[#DED08A] uppercase tracking-wider">
          Daily Legal Challenge &middot; Day {current.code} ({current.theme})
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {challenges.map((c) => (
            <button
              key={c.dayNumber}
              type="button"
              onClick={() => onSelectDay(c.dayNumber)}
              aria-pressed={c.dayNumber === current.dayNumber}
              className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                c.dayNumber === current.dayNumber
                  ? "bg-[#715E00]/30 border-[#DED08A] text-[#DED08A] font-semibold"
                  : "bg-[#000A1D]/60 border-white/10 text-gray-300 hover:border-[#B89900]/40"
              }`}
            >
              Day {c.code}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full h-1 bg-[#000A1D] rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-[#C8A702] to-[#DED08A] transition-all duration-300"
          style={{ width: `${Math.round((current.dayNumber / Math.max(challenges.length, 1)) * 100)}%` }}
        />
      </div>

      <div className="bg-[#000A1D]/70 border border-white/10 rounded-xl p-4 space-y-1.5">
        <p className="text-xs font-semibold text-[#DED08A] uppercase tracking-wider">{current.topic}</p>
        <p className="text-sm md:text-base text-gray-200 leading-relaxed">{current.scenario}</p>
      </div>

      <h2 id="daily-challenge-heading" className="text-lg md:text-2xl font-semibold text-white inter-font leading-relaxed">
        {current.promptTitle} &mdash; {current.question}
      </h2>

      <fieldset className="space-y-3" disabled={Boolean(result) || submitting}>
        <legend className="sr-only">Select the correct answer</legend>
        {current.options.map((opt) => {
          const active = selected === opt.id;
          const isCorrectOpt = result?.correctOption === opt.id;
          const isWrongSelected = result && result.selectedOption === opt.id && !result.isCorrect;

          let btnStyle = "bg-[#000A1D]/60 border-white/10 text-gray-300 hover:border-[#B89900]/40";
          if (isCorrectOpt) btnStyle = "bg-green-950/40 border-green-500/60 text-white";
          else if (isWrongSelected) btnStyle = "bg-red-950/40 border-red-500/60 text-white";
          else if (active) btnStyle = "bg-[#1D1D1D] border-l-4 border-[#DED08A] text-white";

          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedByDay((prev) => ({ ...prev, [current.dayNumber]: opt.id }))}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${btnStyle}`}
            >
              <span
                className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold transition-colors ${
                  isCorrectOpt
                    ? "bg-green-500 text-black"
                    : isWrongSelected
                      ? "bg-red-500 text-white"
                      : active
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
      </fieldset>

      {!result ? (
        <div className="flex flex-wrap items-center justify-between pt-4 border-t border-white/10 gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-gray-300 text-sm font-medium hover:bg-white/5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Setup
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-gray-300 text-sm font-medium hover:bg-white/5 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? "Copied" : "Share"}</span>
            </button>
            <button
              type="button"
              disabled={!selected || submitting}
              onClick={() => onSubmitAnswer(current.dayNumber, selected)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white text-sm font-semibold hover:opacity-90 cursor-pointer disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{submitting ? "Checking..." : "Submit Answer"}</span>
            </button>
          </div>
        </div>
      ) : (
        <DailyChallengeResultPanel result={result} copied={copied} onShare={handleShare} onBack={onBack} />
      )}
    </article>
  );
}
