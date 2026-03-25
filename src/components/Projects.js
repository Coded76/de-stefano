const projects = [
  {
    title: "SMARTPAYGENIE PAYMENTS PLATFORM",
    description:
      "SmartPayGenie is a secure, developer-first payments platform offering both Standard Business Payments and Specialized Industry Payment solutions. It provides businesses with tools to accept, process, and manage transactions globally across fiat and crypto.",
    tags: ["Next.js", "Tailwind CSS", "Node.js", "Socket.io", "Payments APIs"],
    link: "https://smartpaygenie.com/",
  },
  {
    title: "TULUPAY FINTECH SOLUTIONS",
    description:
      "Tulupay is Africa’s Financial Operating System (OS) — an integrated ecosystem that connects payments, identity, compliance, savings, lending, trading, and AI-powered finance under one platform.",
    tags: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Hedera Hashgraph",
    ],
    link: "https://tulupay.com/",
  },
  {
    title: "TULUCOIN (TLC)",
    description:
      "TuluCoin (TLC) is Africa’s first real utility coin, powering the Tulupay ecosystem with payments, remittances, identity, compliance, lending, trading, and tokenized assets. Built for Africa’s economy, TLC connects individuals, businesses, developers, and governments with real-world utility.",
    tags: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Hedera",
      "Web3.js",
      "Ethers.js",
    ],
    link: "https://coin.tulupay.com/",
  },
  {
    title: "TULUPURSE MOBILE/WEB WALLET",
    description:
      "Tulu Purse is a fiat money management platform within the Tulupay ecosystem. It enables users to open free foreign bank accounts, save, receive, transact, exchange, and track expenses all in one secure hub.",
    tags: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Banking APIs",
    ],
    link: "https://purse.tulupay.com/",
  },
  {
    title: "FORM SERVER",
    description:
      "Formserver is a developer-first SaaS tool that provides instant form endpoints without requiring backend code. Developers can connect forms, validate submissions, block spam, and trigger integrations effortlessly.",
    tags: ["React", "Next.js", "Tailwind CSS", "Node.js", "Express"],
    link: "https://form-server-nu.vercel.app/",
  },
  {
    title: "ORYBEL AGENCY WEBSITE",
    description:
      "Orybel is a creative digital agency blending strategy, innovation, and creativity to deliver lasting results. The website showcases services, portfolio, workflow, team, and FAQ, establishing Orybel as a global leader in digital solutions.",
    tags: ["React", "Next.js", "Tailwind CSS", "Node.js", "Figma"],
    link: "https://www.orybelagency.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-purple-400 tracking-wider uppercase mb-4 block">
            Projects
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold">
            Featured <span className="gradient-text">Work</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              className="group glass rounded-2xl p-8 flex flex-col hover:bg-white/6 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Colored top accent */}
              <div className="w-full h-1 rounded-full bg-linear-to-r from-purple-500 to-cyan-500 mb-6 opacity-60 group-hover:opacity-100 transition-opacity" />

              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow icon */}
              <div className="mt-6 flex items-center gap-2 text-sm text-zinc-500 group-hover:text-purple-400 transition-colors">
                View Project
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
