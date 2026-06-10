function Intro() {
  return (
    <section className="relative max-w-[1400px] mx-auto py-28 px-6 overflow-hidden bg-[#04070d] text-white">

      {/* Background Grid */}
      <div
        className="
        absolute inset-0 opacity-[0.04]
        [background-image:linear-gradient(#2e5bff_1px,transparent_1px),linear-gradient(to_right,#2e5bff_1px,transparent_1px)]
        [background-size:120px_120px]
        pointer-events-none
      "
      />

      {/* Glow */}
      <div
        className="
        absolute
        bottom-0
        left-0
        w-[400px]
        h-[400px]
        bg-[#baf600]/10
        blur-[150px]
        rounded-full
      "
      />

      {/* Heading */}
      <div className="relative mb-20 z-10">

        <h2
          className="
          font-['Playfair_Display']
          font-bold
          leading-[0.85]
          text-[72px]
          md:text-[140px]
          tracking-[-0.06em]
          text-white
        "
        >
          TECHNICAL{" "}
          <span className="italic font-normal text-[#2e5bff]">
            VISION
          </span>
        </h2>

        <span
          className="
          absolute
          right-0
          top-5
          text-[#baf600]
          uppercase
          text-[10px]
          tracking-[0.2em]
          font-mono
        "
        >
          // DEFINE IT.
        </span>

      </div>

      {/* Main Grid */}
      <div className="grid md:grid-cols-12 gap-8 relative z-10">

        {/* Card 1 */}
        <div
          className="
          md:col-span-4
          bg-[#07111f]/90
          border border-[#132848]
          backdrop-blur-sm
          p-7
          min-h-[260px]
          shadow-[0_0_40px_rgba(46,91,255,0.06)]
          relative
        "
        >

          {/* Code Block */}
          <div className="font-mono text-xs leading-6 mb-7 space-y-1">

            <div>
              <span className="text-[#baf600]">const</span>{" "}
              <span className="text-white">architecture</span>{" "}
              <span className="text-[#2e5bff]">=</span>{" "}
              <span className="text-[#facc15]">new</span>{" "}
              <span className="text-[#2e5bff]">System</span>
              <span className="text-gray-400">{"({"}</span>
            </div>

            <div className="pl-4">
              <span className="text-gray-300">scalability</span>
              <span className="text-[#2e5bff]">:</span>{" "}
              <span className="text-[#baf600]">true</span>
              <span className="text-gray-500">,</span>
            </div>

            <div className="pl-4">
              <span className="text-gray-300">resilience</span>
              <span className="text-[#2e5bff]">:</span>{" "}
              <span className="text-[#baf600]">0.9999</span>
            </div>

            <div>
              <span className="text-gray-400">{"})"}</span>
              <span className="text-gray-500">;</span>
            </div>

          </div>

          <h3
            className="
            font-['Playfair_Display']
            text-[38px]
            italic
            text-white
            mb-4
          "
          >
            SCALABLE SYSTEMS
          </h3>

          <p className="text-gray-400 text-sm leading-7 font-mono max-w-[320px]">
            Engineered for growth, we build distributed systems that
            handle complexity with elegant simplicity.
          </p>

          <div
            className="
            absolute
            right-6
            top-6
            w-2
            h-2
            bg-[#baf600]
            rounded-full
            shadow-[0_0_15px_#baf600]
          "
          />
        </div>

        {/* Speed Precision Card */}
        <div
          className="
          md:col-span-8
          bg-[#07111f]/90
          border border-[#132848]
          backdrop-blur-sm
          p-10
          flex flex-col justify-center
          min-h-[260px]
          shadow-[0_0_40px_rgba(46,91,255,0.06)]
          relative
        "
        >

          <span className="text-[#baf600] text-xs font-mono uppercase tracking-wide">
            // core_capability
          </span>

          <h2
            className="
            font-['Playfair_Display']
            font-bold
            text-[60px]
            md:text-[78px]
            leading-[0.9]
            mt-5
          "
          >
            <span className="text-[#baf600]">
              SPEED
            </span>

            <br />

            <span className="text-white">
              PRECISION
            </span>
          </h2>

          <div className="flex flex-wrap gap-3 mt-8">

            <span className="border border-[#2e5bff] px-4 py-2 text-xs text-[#2e5bff] font-mono uppercase">
              Latency_Low
            </span>

            <span className="border border-[#baf600] px-4 py-2 text-xs text-[#baf600] font-mono uppercase">
              QA_System
            </span>

            <span className="border border-gray-700 px-4 py-2 text-xs text-gray-400 font-mono uppercase">
              High_Scale_AI
            </span>

          </div>

        </div>

        {/* Bottom Left Card */}
        <div
          className="
          md:col-span-3
          bg-[#07111f]/90
          border border-[#132848]
          backdrop-blur-sm
          p-6
          min-h-[180px]
          relative
          shadow-[0_0_40px_rgba(46,91,255,0.06)]
        "
        >

          <div className="w-full h-[2px] bg-[#2e5bff] mb-8" />

          <p className="font-mono text-gray-400 text-sm leading-7">
            Hardened architectures protecting mission-critical data
            with multi-layer encryption.
          </p>

          <div
            className="
            absolute
            left-6
            bottom-6
            w-2
            h-2
            rounded-full
            bg-[#baf600]
            shadow-[0_0_15px_#baf600]
          "
          />

        </div>

        {/* Radar / Orbit */}
        <div className="md:col-span-9 flex justify-center items-center relative">

          <div className="relative w-[320px] h-[320px]">

            {/* Guide Lines */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-[#0f2647]" />
            <div className="absolute left-1/2 top-0 h-full w-px bg-[#0f2647]" />

            {/* Orbit Rings */}
            <div className="absolute inset-0 rounded-full border border-[#173400]" />
            <div className="absolute inset-[40px] rounded-full border border-[#173400]" />
            <div className="absolute inset-[80px] rounded-full border border-[#173400]" />

            {/* Center Dot */}
            <div
              className="
              absolute
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-3
              h-3
              bg-[#2e5bff]
              rounded-full
              shadow-[0_0_20px_#2e5bff]
              z-20
            "
            />

            {/* Moving Orbit */}
            <div
              className="
              absolute
              inset-0
              animate-[spin_8s_linear_infinite]
            "
            >
              <div
                className="
                absolute
                top-[14px]
                left-1/2
                -translate-x-1/2
                w-2
                h-2
                rounded-full
                bg-[#baf600]
                shadow-[0_0_15px_#baf600]
              "
              />
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Status Panel */}
      <div
        className="
        mt-20
        border border-[#173c74]
        grid grid-cols-2 md:grid-cols-4
        text-[10px]
        font-mono
        uppercase
        relative z-10
      "
      >

        <div className="p-5 border-r border-[#173c74] text-[#baf600]">
          ● Available for Project
        </div>

        <div className="p-5 border-r border-[#173c74] text-gray-300">
          Earth [Remote_Ready]
        </div>

        <div className="p-5 border-r border-[#173c74] text-gray-300">
          GH · LI · TW
        </div>

        <button className="hover:bg-[#081120] transition duration-300 text-white">
          Initialize Connection
        </button>

      </div>

    </section>
  );
}

export default Intro;