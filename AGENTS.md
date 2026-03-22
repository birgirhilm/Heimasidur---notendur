# Vercel React Best Practices

Performance optimization guide for React and Next.js applications, based on:
https://skills.sh/vercel-labs/agent-skills/vercel-react-best-practices

Use this guide during implementation, refactoring, and code review.

## Priority order

1. Eliminating waterfalls (`async-*`) - CRITICAL
2. Bundle size optimization (`bundle-*`) - CRITICAL
3. Server-side performance (`server-*`) - HIGH
4. Client-side data fetching (`client-*`) - MEDIUM-HIGH
5. Re-render optimization (`rerender-*`) - MEDIUM
6. Rendering performance (`rendering-*`) - MEDIUM
7. JavaScript performance (`js-*`) - LOW-MEDIUM
8. Advanced patterns (`advanced-*`) - LOW

## Rules by category

### 1) Eliminating waterfalls (`async-*`)

- `async-defer-await`
- `async-parallel`
- `async-dependencies`
- `async-api-routes`
- `async-suspense-boundaries`

### 2) Bundle size optimization (`bundle-*`)

- `bundle-barrel-imports`
- `bundle-dynamic-imports`
- `bundle-defer-third-party`
- `bundle-conditional`
- `bundle-preload`

### 3) Server-side performance (`server-*`)

- `server-auth-actions`
- `server-cache-react`
- `server-cache-lru`
- `server-dedup-props`
- `server-hoist-static-io`
- `server-serialization`
- `server-parallel-fetching`
- `server-after-nonblocking`

### 4) Client-side data fetching (`client-*`)

- `client-swr-dedup`
- `client-event-listeners`
- `client-passive-event-listeners`
- `client-localstorage-schema`

### 5) Re-render optimization (`rerender-*`)

- `rerender-defer-reads`
- `rerender-memo`
- `rerender-memo-with-default-value`
- `rerender-dependencies`
- `rerender-derived-state`
- `rerender-derived-state-no-effect`
- `rerender-functional-setstate`
- `rerender-lazy-state-init`
- `rerender-simple-expression-in-memo`
- `rerender-split-combined-hooks`
- `rerender-move-effect-to-event`
- `rerender-transitions`
- `rerender-use-deferred-value`
- `rerender-use-ref-transient-values`
- `rerender-no-inline-components`

### 6) Rendering performance (`rendering-*`)

- `rendering-animate-svg-wrapper`
- `rendering-content-visibility`
- `rendering-hoist-jsx`
- `rendering-svg-precision`
- `rendering-hydration-no-flicker`
- `rendering-hydration-suppress-warning`
- `rendering-activity`
- `rendering-conditional-render`
- `rendering-usetransition-loading`
- `rendering-resource-hints`
- `rendering-script-defer-async`

### 7) JavaScript performance (`js-*`)

- `js-batch-dom-css`
- `js-index-maps`
- `js-cache-property-access`
- `js-cache-function-results`
- `js-cache-storage`
- `js-combine-iterations`
- `js-length-check-first`
- `js-early-exit`
- `js-hoist-regexp`
- `js-min-max-loop`
- `js-set-map-lookups`
- `js-tosorted-immutable`
- `js-flatmap-filter`

### 8) Advanced patterns (`advanced-*`)

- `advanced-event-handler-refs`
- `advanced-init-once`
- `advanced-use-latest`

## Pull request checklist

When reviewing React/Next.js changes, verify:

- No unnecessary request waterfalls; independent I/O is parallelized.
- Client bundle impact is minimized (no avoidable barrel imports or eager heavy modules).
- Server data fetching and serialization are efficient and deduplicated.
- State and effects avoid avoidable re-renders.
- Long lists and expensive rendering paths use rendering best practices.
- Hot JavaScript paths avoid repeated expensive work.

## Usage in automated review

Reference rule IDs directly in review comments and commits. Example:

- "Applied `async-parallel` and `server-parallel-fetching` to remove data waterfall in dashboard route."
- "Applied `bundle-dynamic-imports` for editor panel to reduce initial JS."
