export default function Home() {
  const projects = [
    { name: "smara", url: "https://smara.bitwisedharma.com" },
    { name: "weather", url: "https://weather.bitwisedharma.com" },
    { name: "kriya", url: "https://kriya.bitwisedharma.com" },
    { name: "bitwisedharma", url: "https://bitwisedharma.com" },
    { name: "bhashabridge", url: "https://bhashabridge.bitwisedharma.com" },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">
      {/* Main content container */}
      <main className="max-w-xl">
        
        {/* Name / Identity */}
        <div className="mb-16 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight text-foreground mb-2">
            Surya
          </h1>
          <div 
            className="h-[1px] bg-accent animate-line-grow" 
            style={{ width: 24 }}
          />
        </div>

        {/* Minimal tagline */}
        <p className="text-muted text-lg font-light mb-16 animate-fade-in-delay-1">
          building things
        </p>

        {/* Projects section */}
        <section className="animate-fade-in-delay-2">
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted mb-8">
            Projects
          </h2>
          
          <ul className="space-y-4">
            {projects.map((project, index) => (
              <li 
                key={project.name}
                className="animate-fade-in-delay-3"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link text-foreground text-lg font-light inline-block"
                >
                  {project.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Subtle decorative element - inspired by Japanese enso circle */}
        <div className="fixed bottom-8 right-8 md:bottom-16 md:right-16 opacity-[0.08]">
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="60"
              cy="60"
              r="55"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="300 50"
            />
          </svg>
        </div>
      </main>
    </div>
  );
}
