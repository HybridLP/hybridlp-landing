import { useState } from "react";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, RotateCcw, Scale, Share2, XCircle } from "lucide-react";
import type { QuizSubmitResponse } from "../../../services/quizService";
import { buildQuizShareUrl, shareQuizContent } from "../shareQuiz";

interface Props {
  result: QuizSubmitResponse;
  selectedSubject: string;
  onPlayAgain: () => void;
  onChangeSetup: () => void;
}

export default function QuizResults({
  result,
  selectedSubject,
  onPlayAgain,
  onChangeSetup,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleShareScore = async () => {
    const subjectLabel = selectedSubject === "all" ? "Nigerian Law & Citizen Rights" : selectedSubject;
    const url = buildQuizShareUrl({ subject: selectedSubject });
    const status = await shareQuizContent({
      title: `I scored ${result.score}/${result.total} (${result.percentage}%) on HybridLP Nigerian Law Quiz`,
      text: `I just scored ${result.score}/${result.total} (${result.percentage}% — ${result.classification}) on ${subjectLabel} on the HybridLP Nigerian Law Quiz.\n\nThink you know Nigerian law & your rights? Try it now:`,
      url,
    });
    if (status === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="space-y-8 lato-regular">
      <div className="bg-[#0F1B33]/80 backdrop-blur-sm border border-[#B89900]/30 rounded-2xl p-6 md:p-10 text-center space-y-4 shadow-2xl">
        <div className="w-16 h-16 rounded-full bg-[#715E00]/25 border border-[#B89900]/40 text-[#DED08A] flex items-center justify-center mx-auto">
          <Award className="w-8 h-8" />
        </div>
        <p className="text-xs uppercase tracking-widest text-[#DED08A] font-semibold">
          {result.classification}
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white inter-font">
          {result.score} / {result.total} ({result.percentage}%)
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white text-sm font-semibold hover:opacity-90 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play New Unpredictable Set</span>
          </button>
          <button
            type="button"
            onClick={handleShareScore}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#DED08A]/50 text-[#DED08A] text-sm font-semibold hover:bg-[#B89900]/10 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>{copied ? "Score Link Copied!" : "Share Score & Challenge Friends"}</span>
          </button>
          <button
            type="button"
            onClick={onChangeSetup}
            className="px-6 py-3 rounded-lg border border-white/15 text-gray-300 text-sm font-medium hover:bg-white/5 cursor-pointer"
          >
            Change Subject / Count
          </button>
        </div>
      </div>

      {/* HybridLP Marketing & Conversion Strip */}
      <div className="bg-[#0F1B33]/80 border border-[#B89900]/30 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-[#715E00]/25 border border-[#825900] text-[#DED08A] shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-bold text-white inter-font">
              Need Real Legal Guidance or Representation?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
              Manage matters, collaborate with vetted Nigerian lawyers, draft agreements, or register a business in one secure digital law office on HybridLP.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/book-consultation"
            className="px-5 py-2.5 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white text-sm font-semibold hover:opacity-90"
          >
            Book Consultation
          </Link>
          <Link
            to="/quick-service"
            className="px-5 py-2.5 rounded-lg border border-[#DED08A]/50 text-[#DED08A] text-sm font-semibold hover:bg-[#B89900]/10"
          >
            Explore Services
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white inter-font">
          Answer Review &amp; Statutory Authorities
        </h3>
        {result.breakdown.map((item, idx) => (
          <div
            key={item.questionId}
            className={`rounded-2xl p-5 md:p-6 border space-y-3 bg-[#0F1B33]/75 ${
              item.isCorrect ? "border-green-500/30" : "border-red-500/30"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#DED08A] font-semibold uppercase">
                  Q{idx + 1} · {item.subject}
                </p>
                <p className="text-sm md:text-base font-semibold text-white inter-font mt-1">
                  {item.question}
                </p>
              </div>
              {item.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-1" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-1" />
              )}
            </div>

            <div className="text-xs sm:text-sm space-y-1">
              <p className={item.isCorrect ? "text-green-400" : "text-red-400"}>
                Your answer:{" "}
                {item.userChoiceText
                  ? `${item.userChoice}. ${item.userChoiceText}`
                  : "No answer selected"}
              </p>
              {!item.isCorrect && (
                <p className="text-green-400">
                  Correct answer: {item.correctOptionId}. {item.correctOptionText}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm text-gray-300 bg-[#000A1D]/70 border border-white/10 rounded-xl p-3.5 leading-relaxed">
              <strong className="text-[#DED08A]">Authority / Note:</strong> {item.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
