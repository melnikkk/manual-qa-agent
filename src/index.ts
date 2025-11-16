import { DurableObject } from 'cloudflare:workers';

export class QAOrchestrator extends DurableObject {
	constructor(state: DurableObjectState, env: Env) {
		super(state, env);
	}

	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		const path = url.pathname.replace('/api/qa', '') || '/';

		switch (path) {
			case '/status':
				const hasApiKey = !!this.env.ANTHROPIC_API_KEY;

				return new Response(
					JSON.stringify({
						status: 'ok',
						durableObject: 'QAOrchestrator',
						environment: this.env.ENVIRONMENT || 'production',
						apiKeyConfigured: hasApiKey,
						timestamp: new Date().toISOString(),
					}),
					{
						headers: { 'Content-Type': 'application/json' },
					}
				);

			default:
				return new Response(
					JSON.stringify({
						error: 'Not found',
						available_endpoints: ['/api/qa/status'],
					}),
					{
						status: 404,
						headers: { 'Content-Type': 'application/json' },
					}
				);
		}
	}
}

export default {
	async fetch(request, env, _ctx): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname.startsWith('/api/qa')) {
			const id = env.QA_ORCHESTRATOR.idFromName('default');
			const stub = env.QA_ORCHESTRATOR.get(id);

			return stub.fetch(request);
		}

		if (url.pathname === '/health') {
			return new Response(
				JSON.stringify({
					status: 'healthy',
					service: 'manual-qa-agent',
					timestamp: new Date().toISOString(),
				}),
				{
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		return new Response(
			JSON.stringify({
				message: 'Manual QA Agent API',
				endpoints: {
					health: '/health',
					qa_orchestrator: '/api/qa/*',
				},
			}),
			{
				headers: { 'Content-Type': 'application/json' },
			}
		);
	},
} satisfies ExportedHandler<Env>;
