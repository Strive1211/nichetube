import { defineEventHandler, createError } from 'h3'
import { getAccessToken,noStore } from '../utils/auth.js'
import { getSubscriptions,getChannelStatistics } from '../utils/youtube.js'

export default defineEventHandler(async event=>{
  noStore(event)
  const accessToken=await getAccessToken(event)
  try{
    const subscriptions=await getSubscriptions(accessToken)
    const uniqueIds=[...new Set(subscriptions.map(s=>s.channelId))]
    const stats=await getChannelStatistics(uniqueIds,accessToken)
    const map=new Map(stats.map(channel=>[channel.channelId,channel]))
    const channels=subscriptions.map(subscription=>({...subscription,...(map.get(subscription.channelId)||{subscriberCount:null,viewCount:null,videoCount:null,unavailable:true})}))
    return {totalSubscriptions:subscriptions.length,channels}
  }catch(err){
    if(err.status===401)throw createError({statusCode:401,statusMessage:'Please reconnect YouTube'})
    if(err.status===403)throw createError({statusCode:403,statusMessage:'YouTube access unavailable'})
    throw createError({statusCode:502,statusMessage:'Failed to retrieve channel statistics'})
  }
})
