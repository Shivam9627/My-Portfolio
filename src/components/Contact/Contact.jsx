import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaArrowRight, FaGithub, FaLinkedin, FaRegEnvelope } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [isLoading, setIsLoading] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
      import.meta.env;
    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      toast.error("Email service is not configured. Please email me directly instead.");
      return;
    }

    setIsLoading(true);
    try {
      await emailjs.sendForm(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: VITE_EMAILJS_PUBLIC_KEY }
      );
      form.current.reset();
      toast.success("Message sent successfully!", { theme: "dark" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send your message. Please try again or email me directly.", {
        theme: "dark",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="site-container site-section">
      <ToastContainer />
      <div className="section-heading">
        <p className="section-kicker">05 / Your turn</p>
        <h2 className="section-title">Have something in mind? Let&apos;s make it happen.</h2>
        <p className="section-description">
          Tell me a little about what you are working on. I&apos;ll get back to you as soon as I can.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6">
        <aside className="premium-card flex flex-col justify-between p-6 sm:p-8">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c3f56b]/20 bg-[#c3f56b]/[0.07] text-xl text-[#c3f56b]">
              <FaRegEnvelope />
            </span>
            <h3 className="mt-6 font-['Space_Grotesk'] text-2xl font-semibold tracking-tight text-white">
              Let&apos;s start a conversation.
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#92988e]">
              Have a project, opportunity, or just want to say hello? My inbox is always open.
            </p>
            <a
              href="mailto:shivamchamoli03@gmail.com"
              className="mt-6 inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-[#c3f56b] transition hover:text-[#d3ff83]"
            >
              shivamchamoli03@gmail.com <FaArrowRight className="shrink-0 text-xs" />
            </a>
          </div>

          <div className="mt-10 border-t border-white/[0.08] pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#747c70]">
              Elsewhere on the internet
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://github.com/Shivam9627"
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-button !min-h-10 !px-3 !py-2 !text-xs"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/shivam-chamoli-405883303"
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-button !min-h-10 !px-3 !py-2 !text-xs"
              >
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>
        </aside>

        <div className="premium-card p-5 sm:p-7 md:p-8">
          <form ref={form} onSubmit={sendEmail} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-[#c3c8bd]">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                name="user_name"
                placeholder="Jane Smith"
                required
                autoComplete="name"
                className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-[#666e63] transition focus:border-[#c3f56b] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-[#c3c8bd]">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                name="user_email"
                placeholder="jane@example.com"
                required
                autoComplete="email"
                className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-[#666e63] transition focus:border-[#c3f56b] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-[#c3c8bd]">
                What&apos;s this about?
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="A project, opportunity, or just a hello"
                required
                className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-[#666e63] transition focus:border-[#c3f56b] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-[#c3c8bd]">
                Your message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me a little about it..."
                rows="5"
                required
                className="w-full resize-y rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm leading-6 text-white placeholder:text-[#666e63] transition focus:border-[#c3f56b] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={isLoading} className="accent-button w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto">
                {isLoading ? "Sending..." : "Send message"}
                {!isLoading && <FaArrowRight aria-hidden="true" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
