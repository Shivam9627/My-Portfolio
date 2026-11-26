import { SkillsInfo } from "../../constants";

const Skills = () => (
  <section id="skills" className="site-container site-section">
    <div className="section-heading">
      <p className="section-kicker">01 / What I work with</p>
      <h2 className="section-title">Tools for turning ideas into reality.</h2>
      <p className="section-description">
        A practical toolkit spanning user interfaces, back-end systems, and the
        tools that bring products to life.
      </p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      {SkillsInfo.map((category, index) => (
        <article
          key={category.title}
          className="premium-card group relative overflow-hidden p-5 sm:p-7"
        >
          <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-[#c3f56b]/[0.035] blur-2xl transition duration-500 group-hover:bg-[#c3f56b]/[0.08]" />
          <div className="relative">
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-[#7b8376]">
                  CATEGORY 0{index + 1}
                </p>
                <h3 className="font-['Space_Grotesk'] text-xl font-semibold tracking-tight text-[#f0f2eb] sm:text-2xl">
                  {category.title}
                </h3>
              </div>
              <span className="flex h-9 min-w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-2 text-xs font-medium text-[#a2a79d]">
                {String(category.skills.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.075] bg-black/20 px-3 py-2 transition hover:border-[#c3f56b]/25 hover:bg-[#c3f56b]/[0.045]"
                >
                  {skill.logo ? (
                    <img
                      src={skill.logo}
                      alt=""
                      loading="lazy"
                      className="h-4 w-4 object-contain sm:h-[18px] sm:w-[18px]"
                    />
                  ) : (
                    <skill.icon className="h-4 w-4 text-[#c3f56b] sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                  )}
                  <span className="text-xs font-medium text-[#b8bdb3] sm:text-[0.82rem]">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Skills;
