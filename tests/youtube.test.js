import test from 'node:test'
import assert from 'node:assert/strict'
import {getSubscriptions,getChannelStatistics} from '../server/utils/youtube.js'

test('subscription pagination and channel-statistics batching',async()=>{
  const originalFetch=globalThis.fetch
  const requests=[]
  globalThis.fetch=async url=>{
    requests.push(url)
    if(url.pathname.endsWith('/subscriptions')){
      const second=url.searchParams.has('pageToken')
      const start=second?50:0,end=second?53:50
      return Response.json({items:Array.from({length:end-start},(_,i)=>({snippet:{resourceId:{channelId:'UC'+(start+i)},title:'Channel '+(start+i),publishedAt:'2026-01-01T00:00:00Z'}})),...(second?{}:{nextPageToken:'next'})})
    }
    const ids=url.searchParams.get('id').split(',')
    return Response.json({items:ids.map(id=>({id,snippet:{title:id},statistics:id==='UC0'?{hiddenSubscriberCount:true}:{subscriberCount:'1000',viewCount:'12000'}}))})
  }
  try{
    const subs=await getSubscriptions('test')
    assert.equal(subs.length,53)
    const channels=await getChannelStatistics(subs.map(s=>s.channelId),'test')
    assert.equal(channels.length,53)
    assert.equal(channels[0].subscriberCount,null)
    assert.equal(channels[1].subscriberCount,1000)
    assert.equal(requests.length,4)
    assert.equal(requests[2].searchParams.get('id').split(',').length,50)
    assert.equal(requests[3].searchParams.get('id').split(',').length,3)
  }finally{globalThis.fetch=originalFetch}
})
