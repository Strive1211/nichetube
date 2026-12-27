import { defineEventHandler, getHeader, createError } from 'h3'
import { authSettings,getUserSession,noStore } from '../../utils/auth.js'
export default defineEventHandler(async event=>{
  noStore(event)
  if(getHeader(event,'origin')!==authSettings().origin)throw createError({statusCode:403,statusMessage:'Invalid origin'})
  const session=await getUserSession(event)
  if(session)await session.clear()
  return {ok:true}
})
