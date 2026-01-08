import { useMemo, useState } from 'react'
import { FaChartLine, FaClockRotateLeft, FaTrophy } from 'react-icons/fa6'
import Container from '../components/Container'
import { listTests } from '../data/tests'
import { loadAttempts } from '../utils/resultsStorage'
import { isGoodForTest } from '../utils/level'

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return ''
  }
}

export default function ReportsPage() {
  const tests = listTests()
  const attempts = useMemo(() => loadAttempts(), [])

  const [filter, setFilter] = useState('all')

  const filteredAttempts = useMemo(() => {
    if (filter === 'all') return attempts
    return attempts.filter((a) => a.testId === filter)
  }, [attempts, filter])

  const stats = useMemo(() => {
    const total = filteredAttempts.length
    const best = filteredAttempts.reduce((acc, a) => Math.max(acc, a.pct ?? 0), 0)
    const last = filteredAttempts[0] ?? null
    return { total, best, last }
  }, [filteredAttempts])

  return (
    <div className="py-12">
      <Container>
        <div className="max-w-5xl">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium tracking-widest text-white/60">
                REPORTS
              </div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Your results history
              </h1>
              <p className="mt-3 text-sm text-white/70">
                Attempts are saved locally on this device (localStorage).
              </p>
            </div>

            <div className="min-w-[220px]">
              <label className="block text-xs font-medium text-white/70">Filter</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="mt-1 w-full rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-white/30"
              >
                <option value="all">All tests</option>
                {tests.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <FaClockRotateLeft />
                Attempts
              </div>
              <div className="mt-2 text-2xl font-semibold text-white">{stats.total}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <FaTrophy />
                Best score
              </div>
              <div className="mt-2 text-2xl font-semibold text-white">{stats.best}%</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <FaChartLine />
                Last attempt
              </div>
              <div className="mt-2 text-sm font-medium text-white">
                {stats.last ? formatDate(stats.last.createdAt) : '—'}
              </div>
              <div className="mt-1 text-xs text-white/60">
                {stats.last ? `${stats.last.correct}/${stats.last.total} • ${stats.last.level}` : ''}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 overflow-hidden bg-white/5">
            <div className="grid grid-cols-5 bg-white/5 text-xs text-white/60 px-4 py-3">
              <div>Date</div>
              <div>Test</div>
              <div>Score</div>
              <div>Level</div>
              <div className="text-right">Percent</div>
            </div>
            <div className="divide-y divide-white/10">
              {filteredAttempts.map((a) => (
                <div key={a.id} className="grid grid-cols-5 px-4 py-3 text-sm">
                  <div className="text-white/70">{formatDate(a.createdAt)}</div>
                  <div className="text-white/70">{a.testTitle ?? a.testId ?? '—'}</div>
                  <div className="text-white/70">
                    {a.correct}/{a.total}
                  </div>
                  <div
                    className={
                      isGoodForTest(a.level, a.testKind) ? 'text-emerald-300 font-medium' : 'text-red-300 font-medium'
                    }
                  >
                    {a.level}
                  </div>
                  <div className="text-right text-white/70">{a.pct}%</div>
                </div>
              ))}

              {filteredAttempts.length === 0 ? (
                <div className="px-4 py-8 text-sm text-white/70">No attempts yet.</div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
