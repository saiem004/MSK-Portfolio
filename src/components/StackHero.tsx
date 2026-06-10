function StackHero() {
  return (
    <section className="max-w-7xl mx-auto flex flex-col items-start gap-6 pb-16">
      <h1
        className="
          font-['Playfair_Display']
          text-[48px]
          md:text-[72px]
          lg:text-[84px]
          leading-[1.05]
          font-bold
          tracking-[-0.02em]
          uppercase
        "
      >
        <span className="text-[#b8c3ff]">THE STACK</span>{" "}
        <span className="text-white">& THE CONNECT</span>
      </h1>

      <div className="flex items-center gap-4">
        <div className="w-12 h-[2px] bg-[#baf600]" />
        <p
          className="
            font-['JetBrains_Mono']
            text-[11px]
            md:text-xs
            uppercase
            tracking-[0.2em]
            text-[#baf600]
          "
        >
          TECHNICAL PORTFOLIO / VOLUME 01
        </p>
      </div>
    </section>
  );
}

export default StackHero;
