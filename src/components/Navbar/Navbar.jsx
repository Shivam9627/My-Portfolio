import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import leetcodeLogo from "../../assets/work_logo/leetcode.png";

const menuItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "education", label: "Education" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setIsOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    { href: "https://github.com/Shivam9627", label: "GitHub", icon: <FaGithub /> },
    {
      href: "https://www.linkedin.com/in/shivam-chamoli-405883303",
      label: "LinkedIn",
      icon: <FaLinkedin />,
    },
    {
      href: "https://leetcode.com/u/Shivam_Chamoli/",
      label: "LeetCode",
      icon: <img src={leetcodeLogo} alt="" className="h-4 w-4 object-contain" />,
    },
  ];

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 px-4 transition-all duration-300 sm:px-6 ${
        isScrolled ? "py-3" : "py-4 sm:py-5"
      }`}
      aria-label="Main navigation"
    >
      <div
        className={`site-container flex min-h-14 items-center justify-between rounded-2xl border px-4 sm:px-5 ${
          isScrolled
            ? "border-white/10 bg-[#0d100e]/90 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
            : "border-white/[0.07] bg-[#0d100e]/65 backdrop-blur-xl"
        }`}
      >
        <button
          onClick={() => handleMenuItemClick("about")}
          className="group flex items-center gap-2 text-sm font-semibold text-[#f3f4ef] sm:text-base"
          aria-label="Go to home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c3f56b] font-['Space_Grotesk'] text-sm font-bold text-[#10130d]">
            S
          </span>
          <span>Shivam<span className="text-[#c3f56b]">.</span></span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleMenuItemClick(item.id)}
                className="rounded-lg px-3 py-2 text-[0.8rem] font-medium text-[#a2a79d] transition hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <div className="mr-1 flex items-center gap-2 text-xs text-[#8d9388]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c3f56b]" />
            Available for work
          </div>
          <a href="#contact" className="accent-button !min-h-10 !rounded-lg !px-4 !py-2 !text-xs">
            Let&apos;s talk
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xl text-[#e5e9df] md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {isOpen && (
        <div className="site-container mt-2 rounded-2xl border border-white/10 bg-[#101310]/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden">
          <ul className="grid gap-1">
            {menuItems.map((item, index) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-[#c6cbc1] transition hover:bg-white/[0.05] hover:text-[#c3f56b]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#676e63]">0{index + 1}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between border-t border-white/10 px-3 pt-3">
            <div className="flex gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-lg text-[#9ba196] transition hover:text-[#c3f56b]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-xs font-semibold text-[#c3f56b]">
              Get in touch →
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
