import ReactTypingEffect from "react-typing-effect";
import { FaArrowDown, FaArrowRight, FaGithub, FaLinkedin } from "react-icons/fa";
import profileImage from "../../assets/Profile.jpg";
import leetcodeLogo from "../../assets/work_logo/leetcode.png";

const About = () => (
  <section id="about" className="site-container site-section">
    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-14">
      <div className="reveal-up text-center lg:text-left">
        <p className="eyebrow">Portfolio · 2026</p>
        <h1 className="mt-6 font-['Space_Grotesk'] text-[clamp(3.2rem,7.2vw,6.2rem)] font-semibold leading-[0.93] tracking-[-0.075em] text-[#f3f4ef]">
          Building
          <br />
          <span className="text-[#c3f56b]">digital</span> things
          <br />
          that matter.
        </h1>

        <div className="mt-7 flex min-h-8 items-center justify-center gap-2 text-base font-medium text-[#c4c9bd] sm:text-lg lg:justify-start">
          <span className="text-[#80877b]">I&apos;m</span>
          <ReactTypingEffect
            text={["Shivam Chamoli", "a Full-Stack Developer", "a Problem Solver"]}
            speed={75}
            eraseSpeed={40}
            typingDelay={300}
            eraseDelay={1700}
            cursorRenderer={(cursor) => <span className="text-[#c3f56b]">{cursor}</span>}
          />
        </div>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#a2a79d] sm:text-base lg:mx-0">
          I design and develop thoughtful web experiences, from polished interfaces
          to reliable full-stack applications. I care about clean code, useful
          details, and work that makes a difference.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
          <a className="accent-button" href="#work">
            Explore my work <FaArrowRight aria-hidden="true" />
          </a>
          <a className="quiet-button" href="#contact">
            Let&apos;s talk
          </a>
        </div>

        <div className="mt-9 flex items-center justify-center gap-5 lg:justify-start">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#777e73]">
            Find me on
          </span>
          <a
            href="https://github.com/Shivam9627"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-lg text-[#a2a79d] transition hover:text-[#c3f56b]"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/shivam-chamoli-405883303"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-lg text-[#a2a79d] transition hover:text-[#c3f56b]"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://leetcode.com/u/Shivam_Chamoli/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-5 w-5 items-center justify-center"
          >
            <img src={leetcodeLogo} alt="" className="h-full w-full object-contain" />
          </a>
        </div>

        <div className="mt-11 grid grid-cols-3 border-t border-white/10 pt-6 text-left">
          {[
            { value: "700+", label: "Problems solved" },
            { value: "2+", label: "Internships" },
            { value: "16+", label: "Projects built" },
          ].map((stat, index) => (
            <div key={stat.label} className={index > 0 ? "border-l border-white/10 pl-4 sm:pl-6" : ""}>
              <p className="font-['Space_Grotesk'] text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.09em] text-[#858b81] sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="reveal-up mx-auto w-full max-w-[500px]">
        <div className="relative mx-auto aspect-[0.82] max-w-[460px] rounded-[2rem] border border-white/10 bg-[#151915] p-3 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:rounded-[2.4rem] sm:p-4">
          <div className="absolute -left-4 top-12 z-10 rounded-xl border border-white/10 bg-[#101310]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-12">
            <span className="flex items-center gap-2 text-xs font-medium text-[#dfe5d6] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#c3f56b] shadow-[0_0_12px_#c3f56b]" />
              Open to opportunities
            </span>
          </div>
          <img
            src={profileImage}
            alt="Shivam Chamoli"
            className="h-full w-full rounded-[1.5rem] object-cover object-center grayscale-[15%] transition duration-700 hover:grayscale-0 sm:rounded-[1.9rem]"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-b-[1.35rem] bg-gradient-to-t from-black/85 via-black/25 to-transparent px-5 pb-5 pt-20 sm:inset-x-4 sm:bottom-4 sm:rounded-b-[1.75rem] sm:px-6 sm:pb-6">
            <p className="font-['Space_Grotesk'] text-lg font-semibold text-white sm:text-xl">
              Shivam Chamoli
            </p>
            <p className="mt-1 text-sm text-white/65">Full-Stack Developer · India</p>
          </div>
          <a
            href="#skills"
            className="absolute -bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#c3f56b]/30 bg-[#c3f56b] text-[#10130d] shadow-[0_8px_30px_rgba(195,245,107,0.2)] transition hover:rotate-45"
            aria-label="Scroll to skills"
          >
            <FaArrowDown />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default About;
