const links = [
  { label: "Github", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "Email", href: "mailto:contact@msk.tech" },
];

function Footer() {
  return (
    <footer
      className="
        w-full
        border-t-2 border-[#474646]
        bg-[#0c0f10]
        flex flex-col md:flex-row
        justify-between items-start md:items-center
        gap-8
        py-16 md:py-24
        px-6 md:px-16
      "
    >
      <div>
        <div
          className="
            font-['Playfair_Display']
            text-[56px] md:text-[72px]
            font-bold
            tracking-tight
            text-[#b8c3ff]
            leading-none
          "
        >
          MSK
          <span className="text-[#baf600]">.</span>
        </div>

        <p
          className="
            mt-4
            font-['JetBrains_Mono']
            text-[11px]
            uppercase
            tracking-[0.15em]
            text-[#c4c5d9]
          "
        >
          © 2024 M SAIEM KHALID // ENGINEERED FOR IMPACT
        </p>
      </div>

      <div className="flex flex-wrap gap-6 md:gap-8">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.label !== "Email" ? "_blank" : undefined}
            rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
            className="
              relative
              uppercase
              tracking-[0.15em]
              text-[#c4c5d9]
              text-sm
              font-['JetBrains_Mono']
              transition-all
              duration-300
              hover:text-[#baf600]
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-[#baf600]
              after:duration-300
              after:transition-all
              hover:after:w-full
            "
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
