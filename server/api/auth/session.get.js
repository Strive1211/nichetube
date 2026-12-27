import { defineEventHandler } from 'h3'
import { getUserSession,noStore } from '../../utils/auth.js'
export default defineEventHandler(async event=>{
  noStore(event)
  const session=await getUserSession(event)
  return {authenticated:Boolean(session?.data.accessToken)}
})
