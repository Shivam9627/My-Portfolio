import { useEffect, useState } from "react";
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="work" className="site-container site-section">
      <div className="section-heading">
        <p className="section-kicker">03 / A few things I have made</p>
        <h2 className="section-title">Selected work, built to be useful.</h2>
        <p className="section-description">
          A selection of products and experiments that bring together thoughtful
          design and full-stack engineering.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelectedProject(project)}
            className="premium-card group flex min-w-0 flex-col overflow-hidden text-left"
            aria-label={`View ${project.title} project details`}
          >
            <div className="relative flex aspect-[1.65] items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#171b17] p-5 sm:p-6">
              <span className="absolute left-4 top-4 text-[0.65rem] font-semibold tracking-[0.15em] text-[#777e73]">
                PROJECT / {String(index + 1).padStart(2, "0")}
              </span>
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/50 text-sm text-[#dfe5d6] transition group-hover:border-[#c3f56b]/30 group-hover:bg-[#c3f56b] group-hover:text-[#10130d]">
                <FaArrowRight />
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="font-['Space_Grotesk'] text-lg font-semibold tracking-tight text-[#eff1eb] transition group-hover:text-[#c3f56b] sm:text-xl">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[#92988e]">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2 py-1 text-[0.65rem] font-medium text-[#a2a79d]"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-1 py-1 text-[0.65rem] text-[#81887d]">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101310] shadow-2xl sm:rounded-3xl lg:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-lg text-white transition hover:border-[#c3f56b]/30 hover:text-[#c3f56b]"
              aria-label="Close project details"
            >
              <FiX />
            </button>
            <div className="flex min-h-56 items-center justify-center border-b border-white/[0.08] bg-[#171b17] p-8 sm:min-h-72 lg:border-b-0 lg:border-r">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="max-h-72 w-full object-contain"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <p className="section-kicker">Project overview</p>
              <h3 id="project-title" className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#a2a79d]">
                {selectedProject.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs text-[#b8bdb3]">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <a className="accent-button !min-h-11 !px-4 !text-sm" href={selectedProject.webapp} target="_blank" rel="noopener noreferrer">
                  Live project <FaExternalLinkAlt className="text-xs" />
                </a>
                <a className="quiet-button !min-h-11 !px-4 !text-sm" href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                  Source code <FaGithub />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
