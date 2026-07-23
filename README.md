# TypeScript Learn Path

This workspace is set up to hold multiple small TypeScript task files.

## Add tasks

Create task files in `src/tasks/`, for example `src/tasks/math-task.ts`.

## Run a task file

```bash
npm run task -- src/tasks/hello.ts
```

Reusable pattern:

```bash
npm run task -- src/tasks/<your-task-file>.ts
```

## Optional checks

```bash
npm run check
npm run build
```
