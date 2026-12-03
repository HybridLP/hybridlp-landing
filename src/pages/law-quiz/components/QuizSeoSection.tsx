import { Link } from "react-router-dom";

export const QUIZ_FAQS = [
  {
    question: "Can Nigerian police arrest you in place of a relative or suspect?",
    answer:
      "No. Section 36 of the Nigeria Police Act 2020 expressly states that a person shall not be arrested in place of a suspect, and Section 7 of the Administration of Criminal Justice Act (ACJA) 2015 prohibits arrest in lieu unless there are independent lawful grounds.",
  },
  {
    question: "What is the Hybrid LP Daily Legal Challenge?",
    answer:
      "It is a daily Nigerian legal literacy series built around relatable everyday legal scenarios covering fundamental rights, police encounters, tenancy, employment, contracts, corporate law, and consumer protection, citing verified statutes and judicial authorities.",
  },
  {
    question: "How are the Nigerian Law Students Quiz questions randomized?",
    answer:
      "Our full Bar and LL.B. practice mode uses cryptographic Fisher-Yates shuffling on the server across question selection, subject interleaving, and A–D option order so consecutive sessions remain unpredictable.",
  },
];

export default function QuizSeoSection() {
  return (
    <section
      aria-labelledby="seo-overview-heading"
      className="mt-14 pt-10 border-t border-white/10 space-y-10 lato-regular text-gray-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2
            id="seo-overview-heading"
            className="text-xl md:text-2xl font-bold text-[#FAF8F3] inter-font"
          >
            365 Days. 365 Questions. A Legally Informed Society.
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-300">
            The <strong className="text-[#DED08A]">Hybrid LP Daily Legal Challenge</strong> turns
            complex Nigerian statutes into clear, practical lessons for everyday citizens, LL.B.
            undergraduates, and Nigerian Law School candidates. Know your rights, understand the law,
            and protect your future.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl md:text-2xl font-bold text-[#FAF8F3] inter-font">
            Areas Covered Across Nigerian Law
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-300">
            Challenges and practice sets span Fundamental Rights (1999 Constitution Chapter IV),
            Police Act 2020 &amp; ACJA 2015, Evidence Act 2011, Tenancy &amp; Land Use Act,
            Corporate Practice (CAMA 2020), Employment &amp; Labour Act, Consumer Protection (FCCPA
            2018), and Rules of Professional Conduct.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#FAF8F3] inter-font">
          Frequently Asked Questions on Nigerian Legal Rights &amp; Quiz Mode
        </h2>
        <div className="space-y-3">
          {QUIZ_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="bg-[#0F1B33]/65 border border-white/10 rounded-xl p-4 md:p-5 group"
            >
              <summary className="font-semibold text-[#FAF8F3] text-sm md:text-base cursor-pointer list-none flex items-center justify-between gap-4">
                <span>{faq.question}</span>
                <span className="text-[#DED08A] text-xs font-bold shrink-0">Read</span>
              </summary>
              <p className="text-sm text-gray-300 mt-3 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="bg-[#0F1B33]/75 border border-[#B89900]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#FAF8F3] inter-font">
            Need Legal Advice on a Real Matter?
          </h2>
          <p className="text-sm text-gray-300 mt-1">
            Connect with verified Nigerian legal practitioners on Hybrid LP Briefspace.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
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
    </section>
  );
}
