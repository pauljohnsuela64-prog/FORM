import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects, validate } from '../src/content/catalog.ts'

test('the reference project resolves its plate', () => validate(projects))
test('duplicate project routes are rejected', () =>
  assert.throws(() => validate([...projects, ...projects]), /slug/))
test('unknown plates fail before rendering', () =>
  assert.throws(() => validate([{...projects[0], cover: 'missing'}]), /plate/))
test('slugs cannot escape the project folder', () =>
  assert.throws(() => validate([{...projects[0], slug: '../demo'}]), /slug/))
