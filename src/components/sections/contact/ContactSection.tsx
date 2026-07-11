import { contact } from "@/data/contact";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-8 py-40 text-center"
    >
      <p className="uppercase tracking-[0.3em] text-violet-600 font-semibold">
        Get In Touch
      </p>

      <h2 className="text-6xl md:text-8xl font-black mt-8 leading-tight">
        Let's build
        <br />
        something amazing.
      </h2>

      <p className="mt-10 max-w-2xl mx-auto text-zinc-600 text-xl leading-9">
        Whether it's an internship, collaboration,
        AI project, or software engineering opportunity,
        I'd love to hear from you.
      </p>

      <a
        href={`mailto:${contact.email}`}
        className="
          inline-block
          mt-14
          px-8
          py-4
          rounded-full
          bg-black
          text-white
          hover:scale-105
          transition
        "
      >
        Email Me →
      </a>

      <div className="flex justify-center gap-8 mt-14 text-lg">
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a
          href={contact.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
        </a>
      </div>
    </section>
  );
}