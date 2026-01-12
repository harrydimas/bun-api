import { healthCheck } from './src/health.service'
import { usersRouter } from './src/users.router'

const server = Bun.serve({
  routes: {
    '/api/health': {
      GET: () => healthCheck(),
    },
    ...usersRouter,
  },

  fetch() {
    return new Response('Not Found', { status: 404 })
  },
})

console.log(`Server running at ${server.url}`)
