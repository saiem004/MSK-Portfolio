function Hero() {
  return (
    <section className="max-w-7xl mx-auto flex flex-col items-start gap-12 min-h-[820px]">

      {/* Animated Line */}

      <div className="
      w-full
      h-[2px]

      bg-gradient-to-r
      from-transparent
      via-[#2e5bff]
      via-50%
      to-[#baf600]

      bg-[length:200%_100%]

      animate-pulse

      opacity-60
      " />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">

        {/* Left Side */}

        <div className="md:col-span-9 space-y-6">

          {/* Status */}

          <div
            className="
            inline-flex
            items-center
            gap-3

            px-4 py-2

            border-2
            border-[#baf600]/30

            bg-[#baf600]/10

            font-['JetBrains_Mono']

            uppercase
            tracking-[0.15em]

            text-[#baf600]

            text-xs
          "
          >

            <span className="relative flex h-2 w-2">

              <span className="
              absolute
              inline-flex
              h-full
              w-full
              rounded-full
              bg-[#baf600]
              animate-ping
              opacity-75"/>

              <span className="
              relative
              inline-flex
              h-2
              w-2
              rounded-full
              bg-[#baf600]
              "/>

            </span>

            SYSTEM_STATUS: ONLINE

          </div>


          {/* Heading */}

          <h1
            className="
            font-['Playfair_Display']

            text-[48px]
            md:text-[84px]

            leading-[1.05]

            font-bold

            tracking-[-0.02em]

            text-[#e1e3e4]
          "
          >

            CRAFTING ROBUST{" "}

            <span className="
            text-[#2e5bff]
            italic
            font-normal
            ">

              ARCHITECTURES

            </span>

            <br />

            THROUGH{" "}

            <span className="text-[#2e5bff]">

              CLEAN CODE &

            </span>

            <br />

            <span>

              PRECISION.

            </span>

          </h1>


          {/* Paragraph */}

          <p
            className="
            pt-4

            max-w-xl

            text-[#c4c5d9]

            font-['JetBrains_Mono']

            text-[16px]

            leading-8
          "
          >

            Focused on building resilient software architectures and
            immersive digital experiences. I bridge the gap between
            complex engineering and human-centric design to deliver
            high-performance solutions.

          </p>

        </div>


        {/* Right Side */}

        <div className="
        md:col-span-3

        flex
        flex-col

        justify-end

        gap-12
        ">

          {/* Identity Box */}

          <div
            className="
            p-6

            border-2

            border-[#474646]

            border-l-4

            backdrop-blur-xl

            bg-[#2e5bff]/5

            shadow-[4px_4px_0px_0px_rgba(46,91,255,1)]
          "
          >

            <span
              className="
              text-xs

              uppercase

              tracking-[0.15em]

              text-[#baf600]

              font-['JetBrains_Mono']

              block

              mb-3
            "
            >

              // IDENTITY

            </span>

            <p
              className="
              uppercase

              tracking-[0.15em]

              leading-8

              text-white

              font-['JetBrains_Mono']
            "
            >

              Software Engineer

              <br />

              Creative Technologist

              <br />

              M Saiem Khalid

            </p>

          </div>


          {/* Scroll */}

          <div className="
          flex
          items-center
          gap-3

          cursor-pointer

          group
          ">

            <div
              className="
              w-10
              h-10

              border-2

              border-[#2e5bff]

              flex

              items-center

              justify-center

              transition-all

              duration-300

              group-hover:bg-[#2e5bff]
            "
            >

              ↓

            </div>

            <span
              className="
              text-xs

              tracking-[0.15em]

              text-[#c4c5d9]

              font-['JetBrains_Mono']

              uppercase
            "
            >

              SCROLL TO EXPLORE

            </span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;