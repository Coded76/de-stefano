export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start gap-16">
          {/* Left side */}
          <div className="lg:w-1/2">
            <span className="text-sm font-mono text-purple-400 tracking-wider uppercase mb-4 block">
              About Me
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-8 leading-tight">
              Turning vision into{" "}
              <span className="gradient-text">reality</span>
            </h2>
            <div className="space-y-5 text-zinc-400 leading-relaxed">
              <p>
                I&apos;m a full-stack developer with a passion for building
                sleek, user-focused applications. I thrive on learning new
                technologies and applying them to solve real-world problems.
              </p>
              <p>
                With a keen eye for design and a love for clean code, I create
                digital experiences that are both beautiful and functional.
                Every project is an opportunity to push boundaries and deliver
                something exceptional.
              </p>
            </div>
          </div>

          {/* Right side — stats grid */}
          <div className="lg:w-1/2 grid grid-cols-2 gap-4 w-full">
            {[
              { value: "4+", label: "Years Experience" },
              { value: "6+", label: "Projects Completed" },
              { value: "10+", label: "Technologies" },
              { value: "100%", label: "Dedication" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-6 text-center hover:bg-white/6 transition-all duration-300 group"
              >
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
