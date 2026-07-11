import { about } from "@/data/about";
import AboutStats from "./AboutStats";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-8 py-40"
    >
      <p className="uppercase tracking-[0.3em] text-violet-600 font-semibold">
        About
      </p>

      <h2 className="text-6xl md:text-7xl font-black leading-tight mt-6 max-w-4xl">
        {about.heading}
      </h2>

      <div className="grid lg:grid-cols-2 gap-20 mt-20">
        <div>
          <p className="text-xl text-zinc-600 leading-9">
            {about.description}
          </p>

          <div className="mt-12">
            <h4 className="font-semibold mb-6">
              Currently
            </h4>

            <ul className="space-y-4">
              {about.currently.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-violet-600" />

                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="/me.png"
            alt="Ashish Kumar Savarn"
            className="max-w-sm"
          />
        </div>
      </div>

      <AboutStats />
    </section>
  );
}