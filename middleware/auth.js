export default defineNuxtRouteMiddleware(async () => {
  try {
    const request = useRequestFetch()
    const session = await request('/api/auth/session')
    if (!session.authenticated) return navigateTo('/')
  } catch {
    return navigateTo('/')
  }
})
