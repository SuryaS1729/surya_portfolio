import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[68vw] md:w-[52vw] lg:w-[48vw] max-w-[760px] tree-scene"
        aria-hidden
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 760 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            className="tree-branch"
            style={{ ["--path-length" as string]: 560 }}
            d="M380 900 C386 760 380 650 372 560 C365 480 368 420 392 360 C408 318 408 286 390 246"
          />
          <path
            className="tree-branch tree-delay-1"
            style={{ ["--path-length" as string]: 360 }}
            d="M387 520 C450 500 520 452 560 398 C585 362 600 330 608 302"
          />
          <path
            className="tree-branch tree-delay-2"
            style={{ ["--path-length" as string]: 340 }}
            d="M375 560 C318 518 270 458 242 404 C226 374 210 336 206 296"
          />
          <path
            className="tree-branch tree-delay-3"
            style={{ ["--path-length" as string]: 280 }}
            d="M404 452 C454 432 506 394 532 350 C548 324 558 302 564 278"
          />
          <path
            className="tree-branch tree-delay-4"
            style={{ ["--path-length" as string]: 240 }}
            d="M358 470 C330 420 300 390 270 368 C248 350 232 338 216 324"
          />

          <g className="blossom blossom-delay-1" transform="translate(590 296)">
            <circle className="blossom-petal" cx="0" cy="-8" r="6" />
            <circle className="blossom-petal" cx="8" cy="0" r="6" />
            <circle className="blossom-petal" cx="0" cy="8" r="6" />
            <circle className="blossom-petal" cx="-8" cy="0" r="6" />
            <circle className="blossom-petal" cx="0" cy="0" r="4.5" />
          </g>
          <g className="blossom blossom-delay-2" transform="translate(558 342)">
            <circle className="blossom-petal" cx="0" cy="-7" r="5.5" />
            <circle className="blossom-petal" cx="7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="7" r="5.5" />
            <circle className="blossom-petal" cx="-7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="0" r="4" />
          </g>
          <g className="blossom blossom-delay-3" transform="translate(512 388)">
            <circle className="blossom-petal" cx="0" cy="-7" r="5.5" />
            <circle className="blossom-petal" cx="7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="7" r="5.5" />
            <circle className="blossom-petal" cx="-7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="0" r="4" />
          </g>
          <g className="blossom blossom-delay-2" transform="translate(235 328)">
            <circle className="blossom-petal" cx="0" cy="-7" r="5.5" />
            <circle className="blossom-petal" cx="7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="7" r="5.5" />
            <circle className="blossom-petal" cx="-7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="0" r="4" />
          </g>
          <g className="blossom blossom-delay-1" transform="translate(276 374)">
            <circle className="blossom-petal" cx="0" cy="-7" r="5.5" />
            <circle className="blossom-petal" cx="7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="7" r="5.5" />
            <circle className="blossom-petal" cx="-7" cy="0" r="5.5" />
            <circle className="blossom-petal" cx="0" cy="0" r="4" />
          </g>

          <ellipse className="falling-petal petal-delay-1" cx="538" cy="262" rx="5" ry="3" />
          <ellipse className="falling-petal petal-delay-2" cx="500" cy="320" rx="4.5" ry="3" />
          <ellipse className="falling-petal petal-delay-3" cx="260" cy="300" rx="4.5" ry="3" />
          <ellipse className="falling-petal petal-delay-4" cx="300" cy="350" rx="5" ry="3" />
        </svg>
      </div>

      <main className="max-w-2xl relative z-10">
        <div className="mb-14 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight text-foreground mb-2">
            Surya
          </h1>
          <div className="h-[1px] bg-accent animate-line-grow" style={{ width: 24 }} />
        </div>

        <p className="text-foreground text-lg md:text-xl font-light mb-4 animate-fade-in-delay-1">
          Building useful products with careful design and engineering.
        </p>

        <p className="text-muted text-base leading-relaxed mb-12 animate-fade-in-delay-1">
          I build at the intersection of systems, language, and interface clarity. This site is
          intentionally minimal and points to the work directly.
        </p>

        <section className="mb-12 animate-fade-in-delay-2" aria-labelledby="projects-title">
          <h2
            id="projects-title"
            className="text-xs uppercase tracking-[0.2em] text-muted mb-6"
          >
            Projects
          </h2>

          <ul className="space-y-5">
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
                <p className="text-sm text-muted mt-1">{project.blurb}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="animate-fade-in-delay-2" aria-labelledby="contact-title">
          <h2 id="contact-title" className="text-xs uppercase tracking-[0.2em] text-muted mb-4">
            Contact
          </h2>
          <a className="project-link text-foreground" href="mailto:hello@bitwisedharma.com">
            hello@bitwisedharma.com
          </a>
        </section>

      </main>
    </div>
  );
}
