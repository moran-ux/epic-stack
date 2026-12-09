import { register } from 'node:module'
process.env.NODE_ENV = 'development'
process.env.MOCKS = 'true'
register('./hooks.mjs', import.meta.url)
await import('../index.ts')
