import { experiences } from "../../constants";

const Experience = () => (
  <section id="experience" className="site-container site-section">
    <div className="section-heading">
      <p className="section-kicker">02 / Where I have been</p>
      <h2 className="section-title">Learning by building with good people.</h2>
      <p className="section-description">
        Hands-on experience shipping useful products, working across the stack,
        and getting better with every project.
      </p>
    </div>

    <div className="relative grid gap-4 md:grid-cols-2 md:gap-5">
      {experiences.map((experience, index) => (
        <article
          key={experience.id}
          className="premium-card flex h-full min-w-0 flex-col p-5 sm:p-7"
        >
          <div className="mb-7 flex items-start justify-between gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c3f56b]/20 bg-[#c3f56b]/[0.07] font-['Space_Grotesk'] text-lg font-semibold text-[#c3f56b]">
              0{index + 1}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.68rem] font-medium text-[#a2a79d]">
              {experience.date}
            </span>
          </div>

          <p className="text-sm font-medium text-[#c3f56b]">{experience.company}</p>
          <h3 className="mt-1 font-['Space_Grotesk'] text-xl font-semibold tracking-tight text-[#f0f2eb] sm:text-2xl">
            {experience.role}
          </h3>
          <p className="mt-2 text-xs text-[#81887d]">{experience.location}</p>

          <ul className="my-6 flex-1 space-y-3 border-t border-white/[0.08] pt-5">
            {experience.desc.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-[#a2a79d]">
                <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c3f56b]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[0.68rem] font-medium text-[#aab0a5]"
              >
                {skill}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
