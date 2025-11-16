# Manual QA Agent

A Cloudflare Worker-based QA testing agent powered by Claude AI and Durable Objects for state management.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed
- [Cloudflare account](https://dash.cloudflare.com/sign-up)
- [Anthropic API key](https://console.anthropic.com/)

### Installation

```bash
# Install dependencies
bun install
```

### Environment Setup

#### Local Development

1. Copy the example environment file:
2. Edit `.dev.vars` and add your API key:

## Development

```bash
# Start development server (loads .dev.vars automatically)
bun run dev

# The server will be available at:
# http://localhost:8787
```

## Testing

```bash
# Run tests
bun run test

# Generate TypeScript types from wrangler.toml
bun run cf-typegen
```

## License

MIT
