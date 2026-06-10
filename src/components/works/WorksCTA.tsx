import { NavLink } from "react-router-dom";

function WorksCTA() {
  return (
    <section className="max-w-7xl mx-auto py-24 text-center">
      <h2
        className="
          font-['Playfair_Display']
          text-[36px]
          md:text-[52px]
          lg:text-[64px]
          font-bold
          italic
          text-white
          leading-tight
          mb-10
        "
      >
        READY TO BUILD THE FUTURE?
      </h2>

      <NavLink
        to="/labs"
        className="
          inline-block
          bg-[#2e5bff]
          text-white
          px-10 py-4
          border-2 border-black
          font-['JetBrains_Mono']
          font-bold
          uppercase
          tracking-[0.15em]
          text-sm
          shadow-[4px_4px_0px_0px_black]
          transition-all
          duration-300
          no-underline
          hover:bg-[#baf600]
          hover:text-[#151f00]
          hover:translate-x-[2px]
          hover:translate-y-[2px]
          hover:shadow-none
        "
      >
        START A PROJECT →
      </NavLink>
    </section>
  );
}

export default WorksCTA;
