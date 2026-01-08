import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import Container from '../components/Container'
import { getTestById } from '../data/tests'

const SECONDS_PER_QUESTION = 20

export default function TestPage() {
  const navigate = useNavigate()
  const { testId } = useParams()

  const test = useMemo(() => getTestById(testId), [testId])

  const questions = useMemo(() => test?.questions ?? [], [test])
  const total = questions.length

  const [index, setIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [answers, setAnswers] = useState([])
  const [secondsLeft, setSecondsLeft] = useState(SECONDS_PER_QUESTION)

  const lockedRef = useRef(false)

  const current = questions[index]

  if (!test) {
    return <Navigate to="/tests" replace />
  }

  useEffect(() => {
    setIndex(0)
    setSelectedIndex(null)
    setAnswers([])
    setSecondsLeft(SECONDS_PER_QUESTION)
    lockedRef.current = false
  }, [testId])

  useEffect(() => {
    lockedRef.current = false
    setSelectedIndex(null)
    setSecondsLeft(SECONDS_PER_QUESTION)
  }, [index])

  useEffect(() => {
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) return 0
        return s - 1
      })
    }, 1000)

    return () => window.clearInterval(t)
  }, [])

  useEffect(() => {
    if (secondsLeft !== 0) return
    if (lockedRef.current) return
    lockedRef.current = true
    commitAnswer(null)
  }, [secondsLeft])

  function commitAnswer(choiceIndex) {
    const nextAnswers = [...answers]
    nextAnswers[index] = choiceIndex
    setAnswers(nextAnswers)

    const nextIndex = index + 1
    if (nextIndex >= total) {
      const correct = nextAnswers.reduce((acc, a, i) => {
        if (a === questions[i].correctIndex) return acc + 1
        return acc
      }, 0)

      navigate('/results', {
        replace: true,
        state: {
          testId: test.id,
          testTitle: test.title,
          testKind: test.kind,
          correct,
          total,
          answers: nextAnswers,
        },
      })
      return
    }

    setIndex(nextIndex)
  }

  function onSelect(i) {
    if (lockedRef.current) return
    setSelectedIndex(i)
  }

  function onNext() {
    if (lockedRef.current) return
    lockedRef.current = true
    commitAnswer(selectedIndex)
  }

  const progressPct = total > 0 ? Math.round(((index + 1) / total) * 100) : 0
  const timePct = Math.round((secondsLeft / SECONDS_PER_QUESTION) * 100)

  return (
    <div className="py-10">
      <Container>
        <div className="max-w-3xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium tracking-widest text-white/60">
                {test.title.toUpperCase()}
              </div>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Question {index + 1} of {total}
              </h1>
            </div>

            <div className="text-right">
              <div className="text-xs text-white/60">Time left</div>
              <div className="text-lg font-semibold text-white">
                {secondsLeft}s
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-fuchsia-500 to-sky-400"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-emerald-400"
                style={{ width: `${timePct}%` }}
              />
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
            <div className="text-lg font-medium text-white">
              {current?.question}
            </div>

            <div className="mt-5 grid gap-3">
              {current?.options?.map((opt, i) => {
                const selected = selectedIndex === i
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onSelect(i)}
                    className={`text-left rounded-xl border px-4 py-3 text-sm transition ${
                      selected
                        ? 'border-white/20 bg-white/10 text-white'
                        : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/85'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-xs text-white/60">
                You have 20 seconds per question.
              </div>
              <button
                type="button"
                onClick={onNext}
                className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-neutral-950 hover:bg-white/90 transition"
              >
                {index + 1 === total ? 'Finish' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
