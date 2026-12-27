import test from 'node:test'
import assert from 'node:assert/strict'
import {calculateChannelScore,calculateNicheness} from '../lib/nicheness.js'
import {demoProfiles} from '../lib/demoData.js'
test('log scale and caps',()=>{
  assert.deepEqual([0,100,1000,10000,100000,1000000,10000000,100000000].map(calculateChannelScore),[100,100,80,60,40,20,0,0])
  assert.equal(calculateChannelScore(null),null)
  assert.equal(calculateChannelScore(-1),null)
})
test('averages eligible channels',()=>{
  assert.equal(calculateNicheness([{subscriberCount:100},{subscriberCount:10000},{subscriberCount:null}]),80)
  assert.equal(calculateNicheness([]),null)
})
test('demo profiles are ordered by score',()=>{
  const scores=['mainstream','balanced','underground'].map(key=>calculateNicheness(demoProfiles[key].channels))
  assert.ok(scores[0]<scores[1]&&scores[1]<scores[2])
})
