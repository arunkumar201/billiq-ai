# BilliqAI: chatDocs & Custom Chatbot Platform

A scalable platform for document-based AI chatbots and custom chatbot implementations.

## Overview

BilliqAI provides a powerful, flexible architecture for building AI-powered chat applications:

- **chatDocs**: Create chat interfaces for your documents, allowing natural language interaction with PDFs, web pages, and other content
- **Custom Chatbots**: Build specialized chatbots with custom logic using our MCP server framework
- **Multi-Model Support**: Leverage different LLM providers based on your needs

## Repository Structure

```
billiq-ai/
├── apps/                  # Application packages
│   ├── web/               # Next.js frontend application
│   ├── api/               # Main API service
│   └── worker/            # Background task processor
├── packages/              # Shared packages
│   ├── database/          # Database schemas and client
│   ├── ai/                # AI model integrations
│   ├── mcp/               # Message Control Protocol implementation
│   ├── ui/                # Shared UI components
│   └── config/            # Shared configuration
├── infrastructure/        # Deployment and infrastructure code
├── scripts/               # Development and utility scripts
└── docs/                  # Documentation
```

## Getting Started

### Prerequisites

- Node.js 20+
- Docker and Docker Compose
- AWS Account (for production deployment)

### Development Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/billiq-ai.git
   cd billiq-ai
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Start the development environment:

   ```bash
   npm run dev
   ```

5. Access the application:
   - Web UI: http://localhost:3000
   - API: http://localhost:4000

## Code Quality and Standards

We use Biome for code formatting and linting across the codebase. Biome provides a unified tool for both operations, resulting in faster and more consistent code.

### Available Scripts

- Format code:
  ```bash
  pnpm format
  ```

- Lint code:
  ```bash
  pnpm check
  ```

- Fix linting issues:
  ```bash
  pnpm lint:fix
  ```

### Pre-commit Hooks

The repository is configured with Git hooks that automatically:
- Format and lint staged files before committing
- Validate commit message format to ensure consistency

### Editor Integration

It's recommended to install the Biome extension for your editor:
- [VS Code](https://marketplace.visualstudio.com/items?itemName=biomejs.biome)
- [Other editors](https://biomejs.dev/guides/integrate-in-editor/)

## Technology Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: PostgreSQL, MongoDB, Prisma ORM
- **Vector Database**: Pinecone
- **Message Queue**: BullMQ (Redis-based)
- **AI**: OpenAI API (with abstractions for other providers)
- **Infrastructure**: AWS (S3, EC2), Docker
- **Analytics**: Kafka
- **Authentication**: Better-auth
- **Payments**: Stripe
- **Code Quality**: Biome (formatting and linting)

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed contribution guidelines.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
