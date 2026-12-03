import { useState } from "react";
import { Scale, Share2 } from "lucide-react";
import type { DailyChallenge, DailyChallengeResult } from "../../../services/quizService";
import DailyChallengeResultPanel from "./DailyChallengeResultPanel";

interface Props {
  challenges: DailyChallenge[];
  activeDay: number;
  loading: boolean;
  submitting: boolean;
  resultsByDay: Record<number, DailyChallengeResult>;
  onSelectDay: (dayNumber: number) => void;
  onSubmitAnswer: (dayNumber: number, selectedOption: string) => Promise<void>;
}

export default function DailyChallengeCard({
  challenges,
  activeDay,
  loading,
  submitting,
  resultsByDay,
  onSelectDay,
  onSubmitAnswer,
}: Props) {
  const [selectedByDay, setSelectedByDay] = useState<Record<number, string>>({});
  const [copied, setCopied] = useState(false);

  const current = challenges.find((c) => c.dayNumber === activeDay) ?? challenges[0];
  const result = current ? resultsByDay[current.dayNumber] : undefined;
  const selected = current ? selectedByDay[current.dayNumber] ?? "" : "";

  const handleShare = async () => {
    if (!current) return;
    const shareText = `Hybrid LP | Daily Legal Challenge • ${current.code}\n\n${current.scenario}\n\n${current.promptTitle}\n\nTake today's challenge without googling it first: https://hybridlp.com/law-quiz\n\nOne day. One question. One legal lesson. Because law is everyone's business.`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Hybrid LP Daily Legal Challenge • Day ${current.code}`,
          text: shareText,
          url: "https://hybridlp.com/law-quiz",
        });
      } else {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Ignore cancelled share dialog
    }
  };

  if (loading && challenges.length === 0) {
    return (
      <div className="bg-[#0F1B33]/80 border border-[#B89900]/25 rounded-2xl p-8 text-center text-[#FAF8F3]/80 lato-regular">
        Loading Daily Legal Challenge...
      </div>
    );
  }

  if (!current) {
    return (
      <div className="bg-[#0F1B33]/80 border border-[#B89900]/25 rounded-2xl p-8 text-center text-gray-300 lato-regular">
        Daily challenges are unavailable right now. Try the Law Students Practice Quiz tab.
      </div>
    );
  }

  return (
    <article
      aria-labelledby="daily-challenge-heading"
      className="bg-[#0F1B33]/90 backdrop-blur-sm border border-[#B89900]/35 rounded-2xl overflow-hidden shadow-2xl lato-regular"
    >
      <div className="bg-linear-to-r from-[#000A1D] via-[#0F1B33] to-[#000A1D] border-b border-[#B89900]/30 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Scale className="w-5 h-5 text-[#DED08A]" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#DED08A] uppercase">
            DAILY LEGAL CHALLENGE &bull; {current.code}
          </p>
        </div>
        <p className="text-xs sm:text-sm text-[#FAF8F3]/80 font-medium">
          Day {current.code} &mdash; {current.theme}
        </p>
      </div>

      <nav
        aria-label="Daily Legal Challenge editions"
        className="px-6 py-4 flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#000A1D]/40"
      >
        {challenges.map((c) => {
          const isCurrent = c.dayNumber === current.dayNumber;
          const isDone = Boolean(resultsByDay[c.dayNumber]);
          return (
            <button
              key={c.dayNumber}
              type="button"
              onClick={() => onSelectDay(c.dayNumber)}
              aria-pressed={isCurrent}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                isCurrent
                  ? "bg-[#B89900] text-[#000A1D] border-[#DED08A]"
                  : isDone
                    ? "bg-[#15233F] text-[#DED08A] border-[#B89900]/40 hover:border-[#DED08A]"
                    : "bg-[#000A1D]/70 text-gray-300 border-white/10 hover:border-[#B89900]/40"
              }`}
            >
              Day {c.code}
            </button>
          );
        })}
      </nav>

      <div className="p-6 md:p-10 space-y-6">
        <div className="bg-[#FAF8F3] text-[#14171A] rounded-xl p-5 md:p-6 border-l-4 border-[#B89900] shadow-inner space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#825900]">{current.topic}</p>
          <p className="text-sm md:text-base leading-relaxed text-[#23272B]">{current.scenario}</p>
        </div>

        <div className="space-y-2">
          <h2 id="daily-challenge-heading" className="text-xl md:text-2xl font-bold text-[#FAF8F3] inter-font leading-snug">
            {current.promptTitle}
          </h2>
          <p className="text-sm md:text-base text-gray-300 leading-relaxed">{current.question}</p>
        </div>

        <fieldset className="space-y-3" disabled={Boolean(result) || submitting}>
          <legend className="sr-only">Select the correct answer</legend>
          {current.options.map((opt) => {
            const isSelected = selected === opt.id;
            const isCorrectOpt = result?.correctOption === opt.id;
            const isWrongSelected = result && result.selectedOption === opt.id && !result.isCorrect;

            let cardStyle = "bg-[#000A1D]/70 border-white/15 text-[#FAF8F3]/90 hover:border-[#B89900]/50";
            if (isCorrectOpt) cardStyle = "bg-emerald-950/60 border-emerald-400 text-white";
            else if (isWrongSelected) cardStyle = "bg-red-950/60 border-red-400 text-white";
            else if (isSelected) cardStyle = "bg-[#1D1D1D] border-l-4 border-[#DED08A] text-white";

            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedByDay((prev) => ({ ...prev, [current.dayNumber]: opt.id }))}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                    isCorrectOpt
                      ? "bg-emerald-400 text-[#000A1D]"
                      : isWrongSelected
                        ? "bg-red-400 text-[#000A1D]"
                        : isSelected
                          ? "bg-[#B89900] text-[#000A1D]"
                          : "bg-[#15233F] text-[#DED08A] border border-white/10"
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
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              disabled={!selected || submitting}
              onClick={() => onSubmitAnswer(current.dayNumber, selected)}
              className="px-7 py-3.5 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white font-semibold text-sm md:text-base hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
            >
              {submitting ? "Checking Nigerian Law..." : "Submit Answer"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-[#B89900]/40 text-[#DED08A] text-sm font-medium hover:bg-[#B89900]/10 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? "Challenge Link Copied" : "Challenge a Friend"}</span>
            </button>
          </div>
        ) : (
          <DailyChallengeResultPanel result={result} copied={copied} onShare={handleShare} />
        )}
      </div>

      <div className="px-6 py-4 bg-[#000A1D]/80 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF8F3]/75">
        <span>One day. One question. One legal lesson.</span>
        <span className="text-[#DED08A] font-medium">Because law is everyone&rsquo;s business.</span>
      </div>
    </article>
  );
}
