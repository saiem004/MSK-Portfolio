function WorksHero() {
  return (
    <section className="max-w-7xl mx-auto pb-20">
      <h1
        className="
          font-['Playfair_Display']
          text-[56px]
          md:text-[80px]
          lg:text-[96px]
          leading-[0.95]
          font-bold
          tracking-[-0.02em]
        "
      >
        <span className="block text-white">SELECTED</span>
        <span className="block text-[#baf600]">WORKS</span>
      </h1>

      <div className="flex items-start gap-6 mt-10 max-w-2xl">
        <div className="w-[3px] min-h-[60px] bg-[#2e5bff] shrink-0 mt-1" />
        <p
          className="
            font-['JetBrains_Mono']
            text-[11px]
            md:text-xs
            uppercase
            tracking-[0.15em]
            leading-7
            text-[#c4c5d9]
          "
        >
          A curation of engineering challenges met with artistic precision
          and algorithmic efficiency.
        </p>
      </div>
    </section>
  );
}

export default WorksHero;
