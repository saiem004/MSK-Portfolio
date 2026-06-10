import { NavLink } from "react-router-dom";

const navLinks = [
  { label: "Intro", path: "/" },
  { label: "Path", path: "/path" },
  { label: "Work", path: "/works" },
  { label: "Labs", path: "/labs" },
];

function Header() {
  return (
    <nav
      className="
        fixed top-4 left-1/2 -translate-x-1/2
        w-[90%] max-w-5xl
        px-8 py-4
        rounded-xl
        border-2 border-[#474646]
        bg-[#111415]/80
        backdrop-blur-xl
        flex justify-between items-center
        z-50
        shadow-[4px_4px_0px_0px_rgba(46,91,255,1)]
      "
    >
      <NavLink
        to="/"
        className="
          font-['Playfair_Display']
          text-[32px]
          font-bold
          tracking-tight
          text-[#b8c3ff]
          no-underline
        "
      >
        MSK
        <span className="text-[#baf600]">.</span>
        TECH
      </NavLink>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `
              relative
              font-['JetBrains_Mono']
              font-medium
              transition-all
              duration-300
              no-underline

              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:bg-[#baf600]
              after:transition-all
              after:duration-300

              ${
                isActive
                  ? "text-[#baf600] after:w-full"
                  : "text-white/70 after:w-0 hover:text-[#b8c3ff] hover:after:w-full"
              }
            `
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <NavLink
        to="/labs"
        className="
          bg-[#2e5bff]
          text-white
          px-8 py-3
          border-2 border-black
          font-['JetBrains_Mono']
          font-bold
          uppercase
          tracking-[0.15em]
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
        Connect
      </NavLink>
    </nav>
  );
}

export default Header;
