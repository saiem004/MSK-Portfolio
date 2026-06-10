import { useState } from "react";
import { FiPlay, FiMail } from "react-icons/fi";
import { FaDiscord, FaLinkedin } from "react-icons/fa6";

function ContactTerminal() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\n\n${message}`
    );
    window.location.href = `mailto:contact@msk.tech?subject=${subject}&body=${body}`;
  };

  return (
    <section className="max-w-7xl mx-auto pb-24">
      <div className="flex items-center gap-3 mb-8">
        <span className="w-2.5 h-2.5 bg-[#baf600] shrink-0" />
        <h2
          className="
            font-['Playfair_Display']
            text-[32px]
            md:text-[40px]
            font-bold
            text-white
            tracking-tight
          "
        >
          ESTABLISH_CONNECTION
        </h2>
      </div>

      <div
        className="
          border border-[#474646]
          bg-[#0c0f10]/90
          backdrop-blur-sm
          rounded-lg
          overflow-hidden
          shadow-[0_4px_30px_rgba(186,246,0,0.08)]
        "
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#474646]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span
            className="
              font-['JetBrains_Mono']
              text-[10px]
              text-[#c4c5d9]/60
            "
          >
            bash — 80×24
          </span>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-5">
          <div className="font-['JetBrains_Mono'] text-sm space-y-2">
            <p>
              <span className="text-[#baf600]">user@msk-tech:~$</span>{" "}
              <span className="text-white">ssh saiem@portfolio --handshake</span>
            </p>
            <p className="text-[#facc15] text-xs leading-6">
              Authenticity of host &apos;portfolio&apos; can&apos;t be established.
              Connection established. Welcome, visitor.
            </p>
          </div>

          <div className="space-y-5 font-['JetBrains_Mono'] text-sm">
            <div>
              <p className="text-[#baf600] mb-2">user@msk-tech:~$ set visitor_name --value</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="
                  w-full
                  bg-transparent
                  border-b border-[#474646]
                  text-white
                  py-2
                  outline-none
                  focus:border-[#baf600]
                  transition-colors
                  placeholder:text-[#c4c5d9]/40
                "
                placeholder="Your Name"
              />
            </div>

            <div>
              <p className="text-[#baf600] mb-2">user@msk-tech:~$ set contact_method --value</p>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
                className="
                  w-full
                  bg-transparent
                  border-b border-[#474646]
                  text-white
                  py-2
                  outline-none
                  focus:border-[#baf600]
                  transition-colors
                  placeholder:text-[#c4c5d9]/40
                "
                placeholder="email@example.com"
              />
            </div>

            <div>
              <p className="text-[#baf600] mb-2">user@msk-tech:~$ write message --body</p>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="
                  w-full
                  bg-transparent
                  border border-[#474646]
                  text-white
                  p-3
                  outline-none
                  focus:border-[#baf600]
                  transition-colors
                  resize-none
                  placeholder:text-[#c4c5d9]/40
                "
                placeholder="Message content..."
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pt-4 border-t border-[#474646]/50">
            <button
              type="submit"
              className="
                flex items-center gap-3
                px-6 py-3
                border-2 border-[#baf600]
                text-[#baf600]
                font-['JetBrains_Mono']
                text-sm
                uppercase
                tracking-[0.1em]
                transition-all
                duration-300
                hover:bg-[#baf600]
                hover:text-[#151f00]
              "
            >
              [ EXECUTE_SEND ]
              <FiPlay size={14} />
            </button>

            <div className="flex items-center gap-5 text-[#c4c5d9]">
              <a
                href="mailto:contact@msk.tech"
                className="hover:text-[#baf600] transition-colors"
                aria-label="Email"
              >
                <FiMail size={20} />
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#baf600] transition-colors"
                aria-label="Discord"
              >
                <FaDiscord size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#baf600] transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactTerminal;
