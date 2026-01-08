import { QUESTIONS as A1C1_QUESTIONS } from './questions'

const B1_QUESTIONS = [
  {
    id: 'b1q1',
    question: 'Choose the correct option: I wish I _____ more time yesterday.',
    options: ['have', 'had had', 'had', 'would have'],
    correctIndex: 2,
  },
  {
    id: 'b1q2',
    question: 'Pick the best word: The meeting was _____ because the manager was ill.',
    options: ['put off', 'put away', 'put out', 'put up'],
    correctIndex: 0,
  },
  {
    id: 'b1q3',
    question: 'Choose the correct sentence.',
    options: [
      'Despite of the rain, we went out.',
      'Despite the rain, we went out.',
      'Although of the rain, we went out.',
      'In spite the rain, we went out.',
    ],
    correctIndex: 1,
  },
  {
    id: 'b1q4',
    question: 'Pick the correct form: By this time next week, I _____ in London.',
    options: ['will be', 'will have been', 'am', 'was'],
    correctIndex: 0,
  },
  {
    id: 'b1q5',
    question: 'Choose the correct relative clause: The person _____ called you is my brother.',
    options: ['which', 'whose', 'who', 'where'],
    correctIndex: 2,
  },
  {
    id: 'b1q6',
    question: 'Pick the correct meaning: “to run out of something”',
    options: ['to begin something', 'to have no more of something', 'to repair something', 'to search for something'],
    correctIndex: 1,
  },
  {
    id: 'b1q7',
    question: 'Choose the correct reported speech: “I have finished,” she said.',
    options: [
      'She said she has finished.',
      'She said she had finished.',
      'She said she finished.',
      'She said she is finishing.',
    ],
    correctIndex: 1,
  },
  {
    id: 'b1q8',
    question: 'Pick the best option: If he had studied more, he _____ the exam.',
    options: ['would pass', 'will pass', 'would have passed', 'passes'],
    correctIndex: 2,
  },
  {
    id: 'b1q9',
    question: 'Choose the correct word: I’m not used to _____ up so early.',
    options: ['get', 'getting', 'to get', 'got'],
    correctIndex: 1,
  },
  {
    id: 'b1q10',
    question: 'Pick the best connector: He didn’t come, _____ he had promised he would.',
    options: ['because', 'although', 'so', 'therefore'],
    correctIndex: 1,
  },
]

export const TESTS = {
  a1c1: {
    id: 'a1c1',
    title: 'A1–C1 Placement Test',
    description: 'A general assessment that estimates your CEFR level from A1 to C1.',
    questions: A1C1_QUESTIONS.slice(0, 10),
    kind: 'cefr',
  },
  b1: {
    id: 'b1',
    title: 'B1 Focus Test',
    description: 'A B1-focused test to check if you are at intermediate level.',
    questions: B1_QUESTIONS.slice(0, 10),
    kind: 'b1',
  },
}

export function getTestById(testId) {
  return TESTS[testId] ?? null
}

export function listTests() {
  return Object.values(TESTS)
}
