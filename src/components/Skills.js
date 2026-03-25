const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "TypeScript", "HTML/CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    category: "Tools & More",
    items: ["Git", "VS Code", "Figma", "Docker", "MongoDB", "PostgreSQL"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-purple-400 tracking-wider uppercase mb-4 block">
            Skills
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="glass rounded-2xl p-8 hover:bg-white/6 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-white mb-6">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm text-zinc-300 bg-white/4 border border-white/6 hover:border-purple-500/40 hover:text-purple-300 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
