import { Link } from "react-router-dom";

export default function QuickServicesSection() {
  return (
    <section className="px-6 md:px-8 lg:px-20 xl:px-38.25 my-6 md:my-10 space-y-6">
      {/* Duplicated "Not Sure What Legal Help You Need?" design for "Already Know What You Need?" */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-[#15233F] border border-gray-800 rounded-xl p-6 md:p-8 gap-4">
        <h2 className="text-white text-xl md:text-2xl font-semibold inter-font text-center md:text-left">
          Already Know What You Need?
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/book-consultation"
            className="bg-linear-to-b from-[#CAA500] to-[#825900] text-white text-sm md:text-base font-semibold py-3 px-6 rounded-lg transition-all duration-300 active:scale-95 whitespace-nowrap hover:opacity-90 flex items-center gap-2"
          >
            Book a Consultation
          </Link>
          <Link
            to="/quick-service"
            className="border border-[#CAA500] text-[#CAA500] hover:bg-[#CAA500]/10 text-sm md:text-base font-semibold py-3 px-6 rounded-lg transition-all duration-300 active:scale-95 whitespace-nowrap flex items-center gap-2"
          >
            Explore Other Features
          </Link>
        </div>
      </div>

      {/* Law Students Quiz Banner */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-[#15233F] border border-gray-800 rounded-xl p-6 md:p-8 gap-4">
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold inter-font text-center md:text-left">
            Are You a Nigerian Law Student?
          </h2>
          <p className="text-gray-400 text-sm mt-1 text-center md:text-left">
            Test yourself on 1999 CFRN, Evidence Act 2011, CAMA 2020, Criminal Law &amp; RPC with unpredictable shuffles.
          </p>
        </div>
        <Link
          to="/law-quiz"
          className="bg-linear-to-b from-[#CAA500] to-[#825900] text-white text-sm md:text-base font-semibold py-3 px-6 rounded-lg transition-all duration-300 active:scale-95 whitespace-nowrap hover:opacity-90"
        >
          Take Law Quiz
        </Link>
      </div>
    </section>
  );
}
