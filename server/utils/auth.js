import { createHash, randomBytes } from 'node:crypto'
import { OAuth2Client } from 'google-auth-library'
import { createError, getCookie, useSession, setResponseHeader } from 'h3'

export const SESSION_COOKIE = 'nichetube-vue-session'
export const OAUTH_COOKIE = 'nichetube-vue-oauth'
export const YOUTUBE_SCOPE = 'https://www.googleapis.com/auth/youtube.readonly'

export function authSettings() {
  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET
  const secret = process.env.NEXTAUTH_SECRET
  const url = new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000')
  if (!clientId || !clientSecret || !secret || secret.length < 32) {
    throw createError({ statusCode: 503, statusMessage: 'Configure Google OAuth and NEXTAUTH_SECRET in .env.local' })
  }
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))) {
    throw createError({ statusCode: 503, statusMessage: 'Use HTTPS or localhost for OAuth' })
  }
  return {
    clientId, clientSecret, origin: url.origin,
    redirectUri: url.origin + '/api/auth/callback/google',
    secure: url.protocol === 'https:',
    // Derive a dedicated password for the new session format from the existing secret.
    password: createHash('sha256').update('nichetube-vue-session:'+secret).digest('hex'),
  }
}
export function googleClient(settings=authSettings()) {
  return new OAuth2Client(settings.clientId, settings.clientSecret, settings.redirectUri)
}
export function noStore(event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
}
export function sessionOptions(name=SESSION_COOKIE) {
  const c=authSettings()
  return { name, password:c.password, maxAge:name===OAUTH_COOKIE?600:7*24*3600, sessionHeader:false,
    cookie:{httpOnly:true, secure:c.secure, sameSite:'lax', path:'/'} }
}
export async function getUserSession(event, create=false) {
  if (!create && !getCookie(event,SESSION_COOKIE)) return null
  return useSession(event,sessionOptions())
}
export async function getOAuthSession(event, create=false) {
  if (!create && !getCookie(event,OAUTH_COOKIE)) return null
  return useSession(event,sessionOptions(OAUTH_COOKIE))
}
export function oauthChallenge() {
  const verifier=randomBytes(48).toString('base64url')
  return {verifier,state:randomBytes(32).toString('base64url'),challenge:createHash('sha256').update(verifier).digest('base64url')}
}
export function tokenData(tokens, old={}) {
  if (!tokens.access_token || !Number.isFinite(tokens.expiry_date)) throw new Error('Incomplete Google token response')
  return {accessToken:tokens.access_token, expiresAt:tokens.expiry_date, refreshToken:tokens.refresh_token??old.refreshToken??null, subject:old.subject??null}
}
export async function getAccessToken(event) {
  const session=await getUserSession(event)
  if(!session?.data.accessToken)throw createError({statusCode:401,statusMessage:'Please sign in'})
  if(session.data.expiresAt>Date.now()+60000)return session.data.accessToken
  try{
    if(!session.data.refreshToken)throw new Error('Missing refresh token')
    const client=googleClient()
    client.setCredentials({refresh_token:session.data.refreshToken})
    const {credentials}=await client.refreshAccessToken()
    const updated=tokenData(credentials,session.data)
    await session.update(updated)
    return updated.accessToken
  }catch{
    await session.clear()
    throw createError({statusCode:401,statusMessage:'Session expired. Please sign in again.'})
  }
}
