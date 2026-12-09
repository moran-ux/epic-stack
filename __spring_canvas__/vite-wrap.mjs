import { createServer as createHttpServer } from 'node:http'
import * as real from '../node_modules/vite/dist/node/index.js'
export * from '../node_modules/vite/dist/node/index.js'
// Point the HMR client at the page origin instead of a separate 24678 socket.
export const createServer = (inline = {}) =>
	real.createServer({
		...inline,
		server: { ...(inline.server || {}), hmr: { server: createHttpServer(), path: '/ws' } },
	})
