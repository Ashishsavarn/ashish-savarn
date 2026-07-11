interface SkillCategoryProps {
  title: string;
  items: string[];
}

export default function SkillCategory({
  title,
  items,
}: SkillCategoryProps) {
  return (
    <div className="border-t border-zinc-200 py-10">
      <div className="grid lg:grid-cols-3 gap-10">
        <h3 className="text-2xl font-bold">
          {title}
        </h3>

        <div className="lg:col-span-2 flex flex-wrap gap-3">
          {items.map((item) => (
            <span
              key={item}
              className="
              px-5
              py-2
              rounded-full
              bg-zinc-100
              hover:bg-violet-100
              transition
              "
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}