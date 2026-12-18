// Run with Node.js 20+ using `node undo.mjs`. No dependencies or browser access.
// Fix undo without changing the tests. Every tab has a unique ID.
// Keep current tabs in order with all their edits. Restore only missing tabs
// closed by this batch, just before their next surviving original neighbour.
// Append when no such neighbour remains. A second Undo should change nothing.

import { deepStrictEqual } from 'node:assert/strict'

function undo(currentTabs, snapshotBeforeClose, closedIds) {
  return [...snapshotBeforeClose]
}

const snapshot = ['Docs', 'Mail', 'Music', 'Notes'].map(id => ({ id }))
const [docs, mail, music, notes] = snapshot
const closed = [mail.id, music.id]
const idea = { id: 'New idea' }
const draft = { ...docs, title: 'Edited after closing' }
const reopened = { ...mail, pinned: true }

const cases = [
  ['Basic undo', [docs, notes], snapshot],
  ['New tab', [docs, notes, idea], [...snapshot, idea]],
  ['Later edit', [draft, notes], [draft, mail, music, notes]],
  ['Reopened tab', [docs, reopened, notes], [docs, reopened, music, notes]],
  ['Separate close', [docs, idea], [docs, idea, mail, music]],
]

for (const [label, current, expected] of cases) {
  const inputs = structuredClone([current, snapshot, closed])
  const before = structuredClone(inputs)
  try {
    const result = undo(...inputs)
    deepStrictEqual(result, expected)
    deepStrictEqual(inputs, before)
    deepStrictEqual(undo(result, inputs[1], inputs[2]), expected)
    console.log('PASS', label)
  } catch (error) {
    console.log('FAIL', label, error.message)
    process.exitCode = 1
  }
}
