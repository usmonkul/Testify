import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Confetti from 'react-confetti'
import Container from '../components/Container'
import { scoreToTestLevel, isGoodForTest } from '../utils/level'
import { loadAttempts, saveAttempt } from '../utils/resultsStorage'

export default function ResultsPage() {
  const location = useLocation()
  const state = location.state

  const [attempts, setAttempts] = useState([])

  if (!state?.total) {
    return <Navigate to="/tests" replace />
  }

  const { correct, total, testId, testTitle, testKind } = state

  const level = useMemo(
    () => scoreToTestLevel(correct, total, testKind),
    [correct, total, testKind],
  )
  const good = useMemo(() => isGoodForTest(level, testKind), [level, testKind])
  const pct = Math.round((correct / total) * 100)

  useEffect(() => {
    const next = saveAttempt({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      testId,
      testTitle,
      testKind,
      correct,
      total,
      pct,
      level,
    })
    setAttempts(next)
  }, [testId, testTitle, testKind, correct, total, pct, level])

  useEffect(() => {
    setAttempts(loadAttempts())
  }, [])

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-neutral-950">
      <div className="pointer-events-none absolute inset-x-0 top-16 h-72 overflow-hidden">
        <div
          className={`mx-auto h-72 w-[52rem] rounded-full blur-3xl ${
            good
              ? 'bg-emerald-400/15'
              : 'bg-red-400/15'
          }`}
        />
      </div>
      {good ? <Confetti recycle={false} numberOfPieces={280} /> : null}
      <div className="relative py-12">
        <Container>
          <div className="max-w-3xl">
            <div
              className={`rounded-2xl border p-6 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] ${
                good ? 'border-emerald-300/20' : 'border-red-300/20'
              }`}
            >
              <div className="text-xs font-medium tracking-widest text-white/60">
                RESULTS
              </div>

              <div className="mt-2 text-sm text-white/70">
                {testTitle ? `Test: ${testTitle}` : null}
              </div>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Your level:{' '}
                <span className={good ? 'text-emerald-300' : 'text-red-300'}>{level}</span>
              </h1>

              <p className="mt-3 text-white/70">
                Score: <span className="font-semibold text-white">{correct}</span>/{total}{' '}
                ({pct}%)
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Link
                  to={testId ? `/tests/${testId}` : '/tests'}
                  className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-white/90 transition"
                >
                  Retake test
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
                >
                  Back to home
                </Link>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-medium text-white">Interpretation</div>
                <div className="mt-2 text-sm text-white/70 leading-relaxed">
                  {good
                    ? 'Great job. Your result suggests you’re comfortable with intermediate-to-advanced English.'
                    : 'Keep going. Your result suggests you may benefit from more practice at foundational levels.'}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-sm font-medium text-white">Recent attempts</div>
                <div className="mt-3 rounded-xl border border-white/10 overflow-hidden bg-white/5">
                  <div className="grid grid-cols-5 bg-white/5 text-xs text-white/60 px-4 py-2">
                    <div>Date</div>
                    <div>Test</div>
                    <div>Score</div>
                    <div>Level</div>
                    <div className="text-right">Percent</div>
                  </div>
                  <div className="divide-y divide-white/10">
                    {(attempts ?? []).slice(0, 8).map((a) => (
                      <div key={a.id} className="grid grid-cols-5 px-4 py-2 text-sm">
                        <div className="text-white/70">
                          {new Date(a.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-white/70">
                          {a.testTitle ?? a.testId ?? '—'}
                        </div>
                        <div className="text-white/70">
                          {a.correct}/{a.total}
                        </div>
                        <div className={isGoodForTest(a.level, a.testKind) ? 'text-emerald-300 font-medium' : 'text-red-300 font-medium'}>
                          {a.level}
                        </div>
                        <div className="text-right text-white/70">{a.pct}%</div>
                      </div>
                    ))}
                    {(!attempts || attempts.length === 0) ? (
                      <div className="px-4 py-3 text-sm text-white/70">No attempts yet.</div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
