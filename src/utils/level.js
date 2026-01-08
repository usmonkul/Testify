export function scoreToLevel(score, total) {
  const pct = total > 0 ? score / total : 0

  if (pct <= 0.2) return 'A1'
  if (pct <= 0.4) return 'A2'
  if (pct <= 0.6) return 'B1'
  if (pct <= 0.8) return 'B2'
  return 'C1'
}

export function scoreToTestLevel(score, total, testKind) {
  const pct = total > 0 ? score / total : 0

  if (testKind === 'b1') {
    return pct >= 0.7 ? 'B1' : 'A2'
  }

  return scoreToLevel(score, total)
}

export function isGoodLevel(level) {
  return level === 'B2' || level === 'C1'
}

export function isGoodForTest(level, testKind) {
  if (testKind === 'b1') return level === 'B1'
  return isGoodLevel(level)
}
