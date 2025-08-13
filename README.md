# OpenRouter AI SDK generateObject Issue Demo

This project demonstrates that the OpenRouter AI SDK's `generateObject` functionality is still not working with Claude Sonnet models, even with the latest versions installed.

## Installed Versions

- `@openrouter/ai-sdk-provider`: ^1.1.2
- `ai`: ^5.0.12  
- `zod`: ^4.0.17

## Issue

The demo attempts to use OpenRouter's AI SDK to generate structured objects using Claude Sonnet, but this functionality appears to be broken or unsupported.

## Installation

```bash
bun install
```

## Running the Test

```bash
bun run index.ts
```

This will attempt to generate a structured person object using Claude Sonnet through OpenRouter and should demonstrate the failure.

---

This project was created using `bun init` in bun v1.2.2. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.
