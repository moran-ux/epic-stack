export async function resolve(specifier, context, next) {
	if (specifier === 'vite') {
		return { url: new URL('./vite-wrap.mjs', import.meta.url).href, shortCircuit: true }
	}
	return next(specifier, context)
}
