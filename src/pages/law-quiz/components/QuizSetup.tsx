import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Play, Scale, Share2, Shuffle } from "lucide-react";
import { buildQuizShareUrl, shareQuizContent } from "../shareQuiz";

interface Props {
  subjects: string[];
  totalQuestions: number;
  dailyCount: number;
  selectedSubject: string;
  questionCount: number;
  username: string;
  loading: boolean;
  onSubjectChange: (subj: string) => void;
  onCountChange: (count: number) => void;
  onUsernameChange: (username: string) => void;
  onStart: () => void;
  onOpenDaily: () => void;
}

const COUNTS = [5, 10, 25, 50];

export default function QuizSetup({
  subjects,
  totalQuestions,
  dailyCount,
  selectedSubject,
  questionCount,
  username,
  loading,
  onSubjectChange,
  onCountChange,
  onUsernameChange,
  onStart,
  onOpenDaily,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleShareQuiz = async () => {
    const label = selectedSubject === "all" ? "Nigerian Law & Citizen Rights" : selectedSubject;
    const url = buildQuizShareUrl({ subject: selectedSubject, count: questionCount });
    const status = await shareQuizContent({
      title: "HybridLP Nigerian Law Quiz",
      text: `Test your knowledge of ${label} (${questionCount} questions) on the HybridLP Nigerian Law Quiz — designed for everyday citizens & law students:`,
      url,
    });
    if (status === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="bg-[#0F1B33]/80 backdrop-blur-sm border border-[#B89900]/25 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8 lato-regular">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
        <div className="bg-[#000A1D]/70 border border-white/10 rounded-xl p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#715E00]/25 border border-[#825900] text-[#DED08A] shrink-0">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-white inter-font">Nigerian Law &amp; Everyday Rights</p>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Practical rights for everyone &amp; core Nigerian statutes — 1999 CFRN, Police Act 2020, Tenancy, FCCPA 2018, Evidence Act, CAMA 2020 &amp; RPC.
            </p>
          </div>
        </div>
        <div className="bg-[#000A1D]/70 border border-white/10 rounded-xl p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#715E00]/25 border border-[#825900] text-[#DED08A] shrink-0">
            <Shuffle className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-white inter-font">Unpredictable CSPRNG Shuffle</p>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Questions, subject order, and A–D options are cryptographically randomized on every run.
            </p>
          </div>
        </div>
      </div>

      {dailyCount > 0 && (
        <div className="bg-[#000A1D]/70 border border-[#B89900]/35 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#715E00]/25 border border-[#825900] text-[#DED08A] shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-white inter-font">
                Daily Legal Challenge &middot; Day 001 (Know Your Rights)
              </p>
              <p className="text-xs text-gray-400 mt-1">
                One day. One question. One legal lesson. Test {dailyCount} everyday Nigerian legal scenarios.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenDaily}
            className="shrink-0 px-5 py-2.5 rounded-lg bg-[#715E00]/30 border border-[#DED08A] text-[#DED08A] text-sm font-semibold hover:bg-[#715E00]/50 transition-all cursor-pointer"
          >
            Take Daily Challenge
          </button>
        </div>
      )}

      <div>
        <label htmlFor="quiz-username" className="block text-sm font-semibold text-white inter-font mb-2">
          Username
        </label>
        <input
          id="quiz-username"
          type="text"
          autoComplete="username"
          maxLength={50}
          required
          value={username}
          onChange={(event) => onUsernameChange(event.target.value)}
          placeholder="Enter your username"
          className="w-full rounded-xl border border-white/15 bg-[#000A1D]/70 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#DED08A] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-white inter-font mb-3">
          Select Practice Area ({totalQuestions} questions available)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onSubjectChange("all")}
            className={`text-left px-4 py-3.5 rounded-xl border text-sm transition-all cursor-pointer ${
              selectedSubject === "all"
                ? "bg-[#1D1D1D] border-l-4 border-[#DED08A] text-white font-semibold"
                : "bg-[#000A1D]/60 border-white/10 text-gray-300 hover:border-[#B89900]/40"
            }`}
          >
            All Subjects (Mixed Law &amp; Rights)
          </button>
          {subjects.map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => onSubjectChange(subj)}
              className={`text-left px-4 py-3.5 rounded-xl border text-sm transition-all cursor-pointer ${
                selectedSubject === subj
                  ? "bg-[#1D1D1D] border-l-4 border-[#DED08A] text-white font-semibold"
                  : "bg-[#000A1D]/60 border-white/10 text-gray-300 hover:border-[#B89900]/40"
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-white inter-font mb-3">
          Session Length
        </label>
        <div className="grid grid-cols-4 gap-3">
          {COUNTS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onCountChange(c)}
              className={`py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                questionCount === c
                  ? "bg-[#715E00]/30 border-[#DED08A] text-[#DED08A] font-semibold"
                  : "bg-[#000A1D]/60 border-white/10 text-gray-300 hover:border-[#B89900]/40"
              }`}
            >
              {c} Qs
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          disabled={loading || !username.trim()}
          onClick={onStart}
          className="flex-1 py-3.5 px-6 rounded-lg bg-linear-to-br from-[#C8A702] via-[#A97D00] to-[#824E00] text-white font-semibold text-base hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shadow-lg"
        >
          <Play className="w-4 h-4" />
          <span>{loading ? "Shuffling Questions..." : "Start Shuffled Quiz"}</span>
        </button>
        <button
          type="button"
          onClick={handleShareQuiz}
          className="py-3.5 px-5 rounded-lg border border-[#DED08A]/45 text-[#DED08A] font-semibold text-sm hover:bg-[#B89900]/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span>{copied ? "Quiz Link Copied!" : "Share Quiz Link"}</span>
        </button>
      </div>

      <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
        <span>
          Powered by <strong className="text-[#DED08A]">HybridLP</strong> &mdash; Your Digital Law Office for Consultations, Briefs &amp; Legal Drafting.
        </span>
        <Link to="/quick-service" className="text-[#DED08A] font-semibold hover:underline shrink-0">
          Explore HybridLP Services &rarr;
        </Link>
      </div>
    </div>
  );
}
