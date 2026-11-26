import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const links = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "work" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/Shivam9627", icon: <FaGithub /> },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shivam-chamoli-405883303",
      icon: <FaLinkedin />,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/_shivam_chamoli/",
      icon: <FaInstagram />,
    },
    { label: "YouTube", href: "https://www.youtube.com/@shivamchamoli2249", icon: <FaYoutube /> },
  ];

  return (
    <footer className="site-container border-t border-white/[0.08] py-7 sm:py-9">
      <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <a href="#about" className="font-['Space_Grotesk'] text-base font-semibold text-[#f0f2eb]">
          Shivam<span className="text-[#c3f56b]">.</span>
        </a>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-5">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="text-xs text-[#81887d] transition hover:text-[#c3f56b]">
              {link.name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="text-base text-[#81887d] transition hover:text-[#c3f56b]"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-[0.68rem] text-[#62695f] sm:mt-7">
        © 2026 Shivam Chamoli. Designed and built with care.
      </p>
    </footer>
  );
};

export default Footer;
