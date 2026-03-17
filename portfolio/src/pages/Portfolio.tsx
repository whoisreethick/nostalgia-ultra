import FaultyTerminal from '../components/FaultyTerminal'
import PillNav from '../components/PillNav'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Portfolio() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Soft background: terminal + bokeh (subtle) */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 opacity-[0.28] blur-2xl saturate-150">
          <FaultyTerminal
            className="absolute inset-0 mix-blend-screen"
            scale={1.5}
            gridMul={[2, 1]}
            digitSize={1.2}
            timeScale={0.5}
            pause={false}
            scanlineIntensity={0.5}
            glitchAmount={1}
            flickerAmount={1}
            noiseAmp={1}
            chromaticAberration={0}
            dither={0}
            curvature={0.1}
            tint="#A7EF9E"
            mouseReact
            mouseStrength={0.3}
            pageLoadAnimation={false}
            brightness={0.9}
          />
        </div>

        {/* Bokeh blobs */}
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#A7EF9E]/14 blur-3xl" />
        <div className="absolute right-[-120px] top-52 h-96 w-96 rounded-full bg-[#A7EF9E]/14 blur-3xl" />
        <div className="absolute left-1/3 top-[55%] h-[520px] w-[520px] rounded-full bg-[#A7EF9E]/6 blur-3xl" />

        {/* Readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_10%,rgba(167,239,158,0.18),transparent_55%)]" />
      </div>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/70 backdrop-blur relative z-10">
        <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3">
          <a href="#hero" className="justify-self-start font-semibold tracking-tight">
            <span className="text-accent">REETHICK</span>
            <span className="ml-1 text-sm text-muted">/ Portfolio</span>
          </a>

          <div className="min-w-0 justify-self-center">
            <PillNav
              showLogo={false}
              items={[{ label: 'Home', href: '#hero' }, ...NAV_ITEMS]}
              activeHref={typeof window !== 'undefined' ? window.location.hash || '#hero' : '#hero'}
              baseColor="#000000"
              pillColor="#A7EF9E"
              hoveredPillTextColor="#A7EF9E"
              pillTextColor="#000000"
              initialLoadAnimation
            />
          </div>
          <a
            href="/resume.pdf"
            className="justify-self-end rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-black shadow-lg shadow-accent/40 transition hover:brightness-110"
          >
            Download Resume
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 relative z-10">
        {/* Hero */}
        <section
          id="hero"
          className="flex flex-col items-start justify-center gap-8 py-16 md:flex-row md:items-center md:py-24"
        >
          <div className="flex-1 space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">
              Frontend Engineer
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Building clean, recruiter-friendly
              <span className="block text-accent">web experiences.</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              I design and develop modern, performant interfaces with React and
              TypeScript. This portfolio highlights my strongest work so you can
              quickly assess my skills and fit for your team.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#projects"
                className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-black shadow-lg shadow-accent/40 transition hover:brightness-110"
              >
                View projects
              </a>
              <a
                href="#skills"
                className="rounded-full border border-white/15 px-5 py-2 text-sm text-muted transition hover:border-accent hover:text-accent"
              >
                View skills
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-1 justify-center md:mt-0">
            <div className="relative h-40 w-40 rounded-3xl border border-white/10 bg-white/5 p-1 shadow-[0_0_120px_rgba(167,239,158,0.18)] md:h-52 md:w-52">
              <div className="flex h-full w-full items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-[#06110a] to-black">
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted">
                  Your Photo
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="space-y-3 py-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-muted">
            About
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            I&apos;m a developer focused on crafting simple, accessible
            interfaces that feel great to use. I care about maintainable code,
            clear communication with stakeholders, and shipping features that
            solve real problems.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="space-y-6 py-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-muted">
            Skills
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <h3 className="text-sm font-medium text-white">Frontend</h3>
              <ul className="mt-3 space-y-1 text-xs text-muted">
                <li>React, TypeScript</li>
                <li>Vite, SPA architecture</li>
                <li>Tailwind CSS, responsive design</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <h3 className="text-sm font-medium text-white">Backend / Other</h3>
              <ul className="mt-3 space-y-1 text-xs text-muted">
                <li>APIs integration (REST)</li>
                <li>Basic Node.js / tooling</li>
                <li>Git, GitHub</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <h3 className="text-sm font-medium text-white">Soft Skills</h3>
              <ul className="mt-3 space-y-1 text-xs text-muted">
                <li>Clear written communication</li>
                <li>Collaboration with designers & PMs</li>
                <li>Ownership & reliability</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6 py-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-muted">
            Projects
          </h2>
          <div className="space-y-4 text-xs text-muted">
            <p>
              We&apos;ll plug in your real projects here – each with a short,
              results-focused description, tech stack, and links to GitHub and
              live demos.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="space-y-4 py-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-muted">
            Contact
          </h2>
          <p className="max-w-xl text-sm text-muted">
            Ready to talk? Reach out via email and I&apos;ll respond promptly
            with any additional details you need, including tailored project
            highlights or a role-specific resume version.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href="mailto:youremail@example.com"
              className="rounded-full bg-accent px-5 py-2 font-medium text-black shadow-lg shadow-accent/40 transition hover:brightness-110"
            >
              Email me
            </a>
          </div>
        </section>

        <footer className="border-t border-white/10 py-6 text-xs text-muted">
          <p>Built with React, Vite and Tailwind CSS.</p>
        </footer>
      </main>
    </div>
  )
}

