import { Link } from 'react-router-dom'
import { FaChartLine, FaClipboardCheck } from 'react-icons/fa6'
import Container from '../components/Container'
import { listTests } from '../data/tests'

export default function TestsPage() {
  const tests = listTests()

  return (
    <div className="py-12">
      <Container>
        <div className="max-w-4xl">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium tracking-widest text-white/60">
                TESTS
              </div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Choose a test
              </h1>
              <p className="mt-3 text-sm text-white/70">
                Start with the placement test or try the B1 focus test.
              </p>
            </div>

            <Link
              to="/reports"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition"
            >
              <FaChartLine className="text-white/80" />
              View reports
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {tests.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 hover:border-white/15 transition"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold text-white">{t.title}</div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-sky-400 text-white shadow-sm">
                    <FaClipboardCheck />
                  </span>
                </div>
                <div className="mt-2 text-sm text-white/70">{t.description}</div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="text-xs text-white/60">10 questions • 20s each</div>
                  <Link
                    to={`/tests/${t.id}`}
                    className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-neutral-950 hover:bg-white/90 transition"
                  >
                    Start
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  )
}
