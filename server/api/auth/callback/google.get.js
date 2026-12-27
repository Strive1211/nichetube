import { defineEventHandler, getQuery, sendRedirect } from 'h3'
import { authSettings, googleClient, getOAuthSession, getUserSession, tokenData, noStore, YOUTUBE_SCOPE } from '../../../utils/auth.js'
export default defineEventHandler(async event=>{
  noStore(event)
  const query=getQuery(event)
  const pending=await getOAuthSession(event)
  const login=pending?{...pending.data}:null
  if(pending)await pending.clear()
  if(query.error || !login?.state || typeof query.state!=='string' || query.state!==login.state ||
    typeof query.code!=='string' || !login.verifier || Date.now()-login.createdAt>600000) {
    return sendRedirect(event,'/?authError=1',302)
  }
  try{
    const settings=authSettings(), client=googleClient(settings)
    const {tokens}=await client.getToken({code:query.code,codeVerifier:login.verifier,redirect_uri:settings.redirectUri})
    if(!tokens.id_token || (tokens.scope && !tokens.scope.split(' ').includes(YOUTUBE_SCOPE)))throw new Error('Required consent not provided')
    const ticket=await client.verifyIdToken({idToken:tokens.id_token,audience:settings.clientId})
    const subject=ticket.getPayload()?.sub
    if(!subject)throw new Error('Invalid Google identity')
    const session=await getUserSession(event,true)
    await session.update(tokenData(tokens,{subject}))
    return sendRedirect(event,'/dashboard',302)
  }catch{
    return sendRedirect(event,'/?authError=1',302)
  }
})
