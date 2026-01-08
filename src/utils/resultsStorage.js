const STORAGE_KEY = 'testify_attempts_v1'

export function loadAttempts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveAttempt(attempt) {
  const attempts = loadAttempts()
  const next = [attempt, ...attempts].slice(0, 50)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}
