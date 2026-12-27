import { defineEventHandler, sendRedirect } from 'h3'
import { authSettings, googleClient, getOAuthSession, oauthChallenge, YOUTUBE_SCOPE, noStore } from '../../utils/auth.js'
export default defineEventHandler(async event=>{
  noStore(event)
  const settings=authSettings()
  const pending=await getOAuthSession(event,true)
  const {verifier,state,challenge}=oauthChallenge()
  await pending.update({state,verifier,createdAt:Date.now()})
  const url=googleClient(settings).generateAuthUrl({
    access_type:'offline',prompt:'consent',scope:['openid','email','profile',YOUTUBE_SCOPE],
    state,code_challenge:challenge,code_challenge_method:'S256'
  })
  return sendRedirect(event,url,302)
})
