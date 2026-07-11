import { journey } from "@/data/journey";
import JourneyCard from "./JourneyCard";

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="max-w-7xl mx-auto px-8 py-40"
    >
      <p className="uppercase tracking-[0.3em] text-violet-600 font-semibold">
        Engineering Journey
      </p>

      <h2 className="text-6xl md:text-7xl font-black mt-6 max-w-5xl">
        Every project has been a step toward
        building production-ready AI systems.
      </h2>

      <div className="mt-24 space-y-10">
        {journey.map((item) => (
          <JourneyCard
            key={item.year}
            {...item}
          />
        ))}
      </div>
    </section>
  );
}