import { education } from "../../constants";

const Education = () => (
  <section id="education" className="site-container site-section">
    <div className="section-heading">
      <p className="section-kicker">04 / The foundation</p>
      <h2 className="section-title">Curiosity, study, and steady progress.</h2>
      <p className="section-description">
        The academic milestones that shaped how I think, build, and solve problems.
      </p>
    </div>

    <div className="grid gap-4 md:grid-cols-3 md:gap-5">
      {education.map((edu, index) => (
        <article key={edu.id} className="premium-card flex flex-col p-5 sm:p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c3f56b]/20 bg-[#c3f56b]/[0.07] font-['Space_Grotesk'] text-lg font-semibold text-[#c3f56b]">
              0{index + 1}
            </span>
            <div className="h-12 w-12 overflow-hidden rounded-xl border border-white/10 bg-white">
              <img src={edu.img} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <p className="text-xs font-medium text-[#c3f56b]">{edu.date}</p>
          <h3 className="mt-2 font-['Space_Grotesk'] text-lg font-semibold leading-snug text-[#eff1eb] sm:text-xl">
            {edu.degree}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#a2a79d]">{edu.school}</p>
          <div className="mt-5 inline-flex w-fit rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-[#b6bcb0]">
            Grade · {edu.grade}
          </div>
          <p className="mt-5 border-t border-white/[0.08] pt-4 text-sm leading-6 text-[#858c81]">
            {edu.desc}
          </p>
        </article>
      ))}
    </div>
  </section>
);

export default Education;
