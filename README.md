# tfc-effect-2

A TypeScript workspace built with Effect. Runtime: `bun`. Package manager: `bun@1.4.2`.

## Get started

Use Bun 1.4.2 and Node.js 24 or later. Run from the project root:

```sh
bun install
```

## Workspaces

This workspace has no application yet. Add targets with `stack-effect add`.

Shared compiler configuration lives in `packages/config-typescript`. Workspace READMEs describe local setup, configuration, and development commands.

Run `bun run check` from the workspace root. See the [project guides](.docs/README.md) for workspace commands and instructions for selected features.

## Environment setup

Open the environment example for the app or database package you want to run. From its directory, copy `.env.example` to `.env` if you don't already have one. Uncomment the settings you need and fill in credentials locally. After adding a module, copy its new settings into your existing `.env`. Commit the example so teammates can use it.

To list the current examples, including targets added after initial setup, run `git ls-files --cached --others --exclude-standard -- ':(glob)**/.env.example'` from the root. A browser app's `VITE_*` values are public.

## Initial scaffold recipe

From a separate parent directory, create a new `tfc-effect-2` directory:

```sh
bunx stack-effect@latest create tfc-effect-2 --target workspace/tfc-effect-2:workspace-agents-md,workspace-quality-biome --typescript 6 --monorepo turbo --lint biome --format biome --yes
```

This records the stack selection when this README was first generated. It does not include later code changes or targets added with `stack-effect add`. `@latest` and catalog updates can change the generated output.

See the [Stack Effect documentation](https://stack-effect.lloydrichards.dev) for CLI commands, targets, modules, and catalog options.
