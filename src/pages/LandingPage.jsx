import { Link } from 'react-router-dom'
import { FaArrowRight, FaChartLine, FaClock, FaLock } from 'react-icons/fa6'
import { HiMiniSparkles } from 'react-icons/hi2'
import Container from '../components/Container'
import { useAuth } from '../auth/AuthProvider'

export default function LandingPage() {
  const { user } = useAuth()

  return (
    <div>
      <section className="relative overflow-hidden bg-neutral-950">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-500/30 via-violet-500/25 to-sky-400/25 blur-3xl" />
          <div className="absolute -bottom-24 right-[-6rem] h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" />
          <div className="absolute -bottom-28 left-[-6rem] h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_55%)]" />
        </div>

        <Container className="py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center h-[calc(100vh-16rem)]">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                <HiMiniSparkles className="text-sky-300" />
                Fast English placement tests (A1–C1)
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Test your English level.
                <span className="block bg-gradient-to-r from-fuchsia-300 via-violet-200 to-sky-200 bg-clip-text text-transparent">
                  Get results instantly.
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-white/75">
                Take a modern, timed assessment and receive an estimated CEFR
                level. Clean experience, professional results, and a history of
                attempts.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {user ? (
                  <Link
                    to="/tests"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-white/90 transition shadow-sm"
                  >
                    Start now
                    <FaArrowRight />
                  </Link>
                ) : (
                  <Link
                    to="/auth"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-white/90 transition shadow-sm"
                  >
                    Sign in to start
                    <FaArrowRight />
                  </Link>
                )}
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
                >
                  Explore features
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80">
                  <FaClock className="text-emerald-300" />
                  20s / question
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80">
                  <FaChartLine className="text-sky-300" />
                  Instant level
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80">
                  <FaLock className="text-violet-300" />
                  Secure login
                </div>
              </div>
            </div>

            <div className="lg:justify-self-end">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-red-400/70" />
                    <div className="h-2 w-2 rounded-full bg-amber-300/70" />
                    <div className="h-2 w-2 rounded-full bg-emerald-300/70" />
                  </div>
                  <div className="text-xs text-white/60">testify.app</div>
                </div>

                <div className="mt-4 rounded-xl bg-neutral-950/60 p-4 font-mono text-[12px] leading-relaxed text-white/80">
                  <div className="text-white/55">$ testify run placement --timed</div>
                  <div className="mt-2">
                    <span className="text-emerald-300">✓</span> 10 questions
                  </div>
                  <div>
                    <span className="text-emerald-300">✓</span> 20 seconds each
                  </div>
                  <div>
                    <span className="text-emerald-300">✓</span> CEFR result: <span className="text-sky-200">B2</span>
                  </div>
                  <div className="mt-3 text-white/55">Open Reports to track progress.</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="features" className="border-t border-white/10 bg-neutral-950">
        <Container className="py-14">
          <div className="max-w-3xl">
            <div className="text-xs font-medium tracking-widest text-white/60">
              WHY TESTIFY
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              Minimal in flow. Premium in feel.
            </h2>
            <p className="mt-3 text-sm text-white/70">
              A clean testing experience inspired by modern developer-first UX.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-sky-400 text-white shadow-sm">
                  <FaClock />
                </span>
                <div className="text-sm font-semibold text-white">Timed & fair</div>
              </div>
              <div className="mt-3 text-sm text-white/70">
                20 seconds per question keeps the test consistent and focused.
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-400 text-white shadow-sm">
                  <FaChartLine />
                </span>
                <div className="text-sm font-semibold text-white">Instant level</div>
              </div>
              <div className="mt-3 text-sm text-white/70">
                Get an estimated CEFR level right after the final question.
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-400 text-white shadow-sm">
                  <FaLock />
                </span>
                <div className="text-sm font-semibold text-white">Secure sign-in</div>
              </div>
              <div className="mt-3 text-sm text-white/70">
                Email/password and Google sign-in powered by Supabase.
              </div>
            </div>
          </div>
        </Container>
      </section>

      <footer className="border-t border-white/10 bg-neutral-950 py-10">
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-white/60">© {new Date().getFullYear()} Testify</div>
            <div className="text-xs text-white/60">Built with React + Tailwind + Supabase</div>
          </div>
        </Container>
      </footer>
    </div>
  )
}
