const stats = [
  {
    value: "05+",
    label: "Major Projects",
  },
  {
    value: "15+",
    label: "Technologies",
  },
  {
    value: "AI",
    label: "Focused",
  },
  {
    value: "2027",
    label: "Graduate",
  },
];

export default function AboutStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-24">
      {stats.map((item) => (
        <div key={item.label}>
          <h3 className="text-5xl font-black">
            {item.value}
          </h3>

          <p className="text-zinc-500 mt-3">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}