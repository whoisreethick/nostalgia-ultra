import FaultyTerminal from '../components/FaultyTerminal'

export default function Landing({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-black text-white">
      <div className="absolute inset-0">
        <FaultyTerminal
          className="absolute inset-0"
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
          mouseStrength={0.5}
          pageLoadAnimation
          brightness={1}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(167,239,158,0.20),transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#A7EF9E]">
          Welcome
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Enter my portfolio
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75">
          Projects, skills, and a resume download — optimized for recruiters.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onEnter}
            className="rounded-full bg-[#A7EF9E] px-6 py-2.5 text-sm font-medium text-black shadow-lg shadow-[#A7EF9E]/25 transition hover:brightness-110"
          >
            Enter
          </button>
          <a
            href="/resume.pdf"
            className="rounded-full border border-white/20 bg-black/20 px-6 py-2.5 text-sm text-white/80 backdrop-blur transition hover:border-[#A7EF9E]/60 hover:text-white"
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  )
}

