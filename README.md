# bun-21342

Minimal reproduction for issue:
https://github.com/oven-sh/bun/issues/21342

## Reproduction stpes

1. install dependencies:

```bash
bun install
```

2. Run the test

```bash
bun run test.ts
```

3. Observe the logs:

- it should log "starting container"
- it should also have logged "container started", but it doesn't.

## Context

This project was created using `bun init` in bun v1.3.3. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
