# @billiq/biome-config

Shared Biome configuration for BillIQ projects.

## Installation

Since this is a workspace package, it's already available in your monorepo. Just add it as a dependency in your package.json:

```json
{
  "devDependencies": {
    "@billiq/biome-config": "workspace:*"
  }
}
```

## Usage

1. Add the shared scripts to your package.json:

```json
{
  "scripts": {
    "lint": "biome check .",
    "lint:fix": "biome check --write .",
    "format": "biome format .",
    "format:fix": "biome format --write ."
  }
}
```

2. Create a `biome.json` file in your package root and extend this configuration:

```json
{
  "extends": ["@billiq/biome-config"]
}
```

You can also override or extend specific rules:

```json
{
  "extends": ["@billiq/biome-config"],
  "linter": {
    "rules": {
      "suspicious": {
        "noConsoleLog": "error" // Override to make console.log an error instead of warning
      }
    }
  }
}
```

## Available Scripts

- `pnpm lint` - Run Biome check without fixing
- `pnpm lint:fix` - Run Biome check and fix issues
- `pnpm format` - Run Biome format without fixing
- `pnpm format:fix` - Run Biome format and fix issues

These scripts are available both at the root level (which runs for all packages) and within individual packages.

## Features

This configuration includes:

- Standard formatting rules (2 spaces, 100 char line width)
- Import organization
- Strict TypeScript linting rules
- Accessibility (a11y) checks
- Performance optimizations
- Best practices enforcement
- Git integration
- Common ignore patterns

## Contributing

To modify the shared configuration:

1. Update the rules in `packages/biome-config/index.json`
2. Run `pnpm install` to update the workspace
3. Test the changes in dependent packages 
