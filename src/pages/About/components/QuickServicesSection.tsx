import { Link } from "react-router-dom";

export default function QuickServicesSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between bg-[#15233F] border border-gray-800 rounded-xl p-6 md:p-8 my-8 md:my-12 gap-4" >

      <h2 className="text-white text-xl md:text-2xl font-semibold inter-font text-center md:text-left">
        Already Know What You Need?
      </h2>

      <div className="flex flex-wrap items-center justify-center gap-3">

        <Link
          to="/quick-service"
          className="border border-[#CAA500] text-[#CAA500] hover:bg-[#CAA500]/10 text-sm md:text-base font-semibold py-3 px-6 rounded-lg transition-all duration-300 active:scale-95 whitespace-nowrap flex items-center gap-2"
        >
          Explore Other Features
        </Link>
      </div>
    </section >


  );
}
