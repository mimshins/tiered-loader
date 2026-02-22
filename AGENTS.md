# Implementation Agents

This document describes the architecture and implementation strategy for the
tiered-loader library.

## Architecture Overview

```
tiered-loader/
├── common/                   # Shared types and constants
│   └── src/
│       ├── index.ts          # Public exports
│       └── tier.ts           # Tier constants and type
├── packages/
│   ├── runtime/              # Client-side loading orchestration
│   │   └── src/
│   │       ├── index.ts      # Public API exports only
│   │       ├── types.ts      # Type definitions
│   │       ├── constants.ts  # Re-exports from common
│   │       ├── loader.ts     # Core tier management
│   │       ├── budget.ts     # Runtime size tracking
│   │       ├── prefetch.ts   # Prefetch strategies
│   │       └── conditional.ts # Conditional loading
│   ├── babel/                # Babel plugin
│   │   └── src/
│   │       ├── index.ts      # Public API exports only
│   │       ├── types.ts      # Type definitions
│   │       └── plugin.ts     # Plugin implementation
│   ├── webpack/              # Webpack plugin
│   │   └── src/
│   │       ├── index.ts      # Public API exports only
│   │       ├── types.ts      # Type definitions
│   │       └── plugin.ts     # Plugin implementation
│   └── analyzer/             # Dependency graph analysis
│       └── src/
│           ├── index.ts      # Public API exports only
│           ├── types.ts      # Type definitions
│           └── analyzer.ts   # Analyzer implementation
```

**Path Aliases (tsconfig.json):**

- `@repo/common` → `./common/src/index.ts`
- `@krapht/tiered-loader-runtime` → `./packages/runtime/src/index.ts`
- `@krapht/tiered-loader-babel` → `./packages/babel/src/index.ts`
- `@krapht/tiered-loader-webpack` → `./packages/webpack/src/index.ts`
- `@krapht/tiered-loader-analyzer` → `./packages/analyzer/src/index.ts`

## Core Concepts

### 1. Tiered Loading

- **Tier 1 (CRITICAL_PATH)**: Synchronous imports, critical rendering path
- **Tier 2 (DISPLAY_CRITICAL)**: `importForDisplay` - above-the-fold content
- **Tier 3 (POST_DISPLAY)**: `importForAfterDisplay` - analytics, subscriptions

### 2. Static Analysis

Build tools analyze import statements to:

- Determine module tier assignments
- Generate dependency graphs
- Split bundles accordingly
- Enforce size budgets

### 3. Deferred Execution

Modules return promise-based wrappers that:

- Lazy load on first access
- Cache loaded modules
- Provide `onReady` callback API

## Current Implementation Status

### Runtime Package (@krapht/tiered-loader-runtime)

**Implemented:**

- Type definitions for all core APIs
- Tier constants (CRITICAL_PATH, DISPLAY_CRITICAL, POST_DISPLAY)
- Module structure and interfaces

**To Implement:**

- `DeferredModule` class implementation
  - `load()` method with caching
  - `onReady()` callback execution
  - `isLoaded()` state tracking
- `importForDisplay()` function
- `importForAfterDisplay()` function
- `loadTier()` orchestration
- `getCurrentTier()` state management
- `preloadTier()` prefetching
- Prefetch strategies:
  - `prefetchOnHover()`
  - `prefetchOnFocus()`
  - `prefetchOnMouseDown()`
  - `prefetchOnVisible()`
- Budget tracking:
  - `setBudgets()`
  - `trackModuleSize()`
  - `getBudgetReport()`
  - `getAllModules()`
  - `resetTracking()`
- Conditional loading:
  - `importWhen()` implementation

### Babel Package (@krapht/tiered-loader-babel)

**To Implement:**

- Babel plugin factory
- AST transformation for:
  - `importForDisplay` → dynamic imports
  - `importForAfterDisplay` → dynamic imports
  - `importWhen` → conditional dynamic imports
- Metadata generation for dependency analysis
- Debug output support

### Webpack Package (@krapht/tiered-loader-webpack)

**Implemented:**

- Plugin class structure
- Type definitions for options

**To Implement:**

- `TieredLoaderPlugin.apply()` method
- Module graph analysis
- Tier assignment logic
- Split chunks optimization
- Manifest generation
- Budget validation
- Warning/error emission

### Analyzer Package (@krapht/tiered-loader-analyzer)

**Implemented:**

- Type definitions for dependency graph structures

**To Implement:**

- `buildDependencyGraph()` - parse and analyze imports
- `detectCircularDependencies()` - cycle detection
- `getTransitiveDependencies()` - recursive dependency collection
- `optimizeTierAssignments()` - cross-tier optimization
- `exportGraph()` - visualization export (DOT, JSON, Mermaid)

## Implementation Tasks

### Phase 1: Runtime Core

1. Implement `DeferredModule` class
2. Implement tier queue management
3. Implement `loadTier()` orchestration
4. Add prefetch strategies

### Phase 2: Build Transformers

1. Babel plugin for import rewriting
2. Webpack plugin for bundle splitting
3. Dependency graph analyzer
4. Budget enforcement tooling

### Phase 3: Advanced Features

1. Conditional loading (`importWhen`)
2. Data-driven loading
3. Route-based prefetching
4. Performance monitoring

## Design Decisions

- **TypeScript-first**: Full type safety for module loading
- **Framework-agnostic**: Works with React, Vue, vanilla JS
- **Build-tool flexible**: Support Babel, Webpack, Rollup, Vite
- **Zero runtime overhead for Tier 1**: Regular imports stay fast
- **Separation of Concerns**: `index.ts` files contain only exports, no logic
- **Shared Common**: Tier constants and types centralized in `@repo/common`
