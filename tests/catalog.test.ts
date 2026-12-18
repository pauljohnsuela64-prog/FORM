import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects, validate, categories, architecture, featured } from '../src/content/catalog.ts'

test('collection types reflect architecture only',()=>{
  assert.deepEqual(categories,['Houses','Pavilions'])
  assert.deepEqual(architecture.map(p=>p.number),['01','04','05','06'])
  assert.deepEqual(featured.map(p=>p.number),['01','02','03'])
})
test('duplicate project numbers fail validation',()=>
  assert.throws(()=>validate([projects[0],{...projects[1],number:projects[0].number}]),/number/))

test('the reference project resolves its plate', () => validate(projects))
test('duplicate project routes are rejected', () =>
  assert.throws(() => validate([...projects, ...projects]), /slug/))
test('unknown plates fail before rendering', () =>
  assert.throws(() => validate([{...projects[0], cover: 'missing'}]), /plate/))
test('slugs cannot escape the project folder', () =>
  assert.throws(() => validate([{...projects[0], slug: '../demo'}]), /slug/))
