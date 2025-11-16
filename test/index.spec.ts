import { env, createExecutionContext, waitOnExecutionContext, SELF } from 'cloudflare:test';
import { describe, it, expect } from 'vitest';
import worker from '../src/index';

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

describe('Manual QA Agent Worker', () => {
	it('responds with API info on root endpoint (unit style)', async () => {
		const request = new IncomingRequest('http://example.com');
		const ctx = createExecutionContext();
		const response = await worker.fetch(request, env, ctx);
		await waitOnExecutionContext(ctx);

		const data = await response.json();

		expect(data).toHaveProperty('message', 'Manual QA Agent API');
		expect(data).toHaveProperty('endpoints');
	});

	it('responds with health check (integration style)', async () => {
		const response = await SELF.fetch('https://example.com/health');
		const data = await response.json();

		expect(data).toHaveProperty('status', 'healthy');
		expect(data).toHaveProperty('service', 'manual-qa-agent');
		expect(data).toHaveProperty('timestamp');
	});

	it('routes to Durable Object correctly', async () => {
		const response = await SELF.fetch('https://example.com/api/qa/status');
		const data = await response.json();

		expect(data).toHaveProperty('status', 'ok');
		expect(data).toHaveProperty('durableObject', 'QAOrchestrator');
		expect(data).toHaveProperty('timestamp');
	});
});
