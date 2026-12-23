import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {test} from 'node:test'

const json=(file:string)=>JSON.parse(readFileSync(file,'utf8'))

test('release candidate version and lock agree',()=>{
  const manifest=json('package.json')
  const lock=json('package-lock.json')
  assert.equal(manifest.version,'1.0.0')
  assert.equal(manifest.private,true)
  assert.equal(lock.version,manifest.version)
  assert.equal(lock.packages[''].version,manifest.version)
})

test('static hosting preserves directory routes and revalidates stable asset names',()=>{
  const config=json('vercel.json')
  assert.equal(config.git.deploymentEnabled,false)
  assert.equal(config.installCommand,'npm ci')
  assert.equal(config.buildCommand,'npm run build')
  assert.equal(config.outputDirectory,'dist')
  assert.equal(config.trailingSlash,true)
  assert.equal(config.rewrites,undefined)
  const all=config.headers.find((rule:{source:string})=>rule.source==='/(.*)')
  assert.equal(all.headers.find((header:{key:string})=>header.key==='Cache-Control').value,
    'public, max-age=0, must-revalidate')
})
