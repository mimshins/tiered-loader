<div align="center">

# Tiered Loader

</div>

<div align="center">

Tiered module loading system inspired by Meta's approach.

</div>

<hr />

## Overview

Tiered Loader is a JavaScript module loading system that optimizes application
startup by splitting code into three tiers:

- **Tier 1 (CRITICAL_PATH)**: Synchronous imports for critical rendering path
- **Tier 2 (DISPLAY_CRITICAL)**: Above-the-fold content loaded with
  `importForDisplay`
- **Tier 3 (POST_DISPLAY)**: Analytics, subscriptions, and non-critical features
  loaded with `importForAfterDisplay`

This approach reduces initial bundle size and improves Time to Interactive (TTI)
by deferring non-critical code.

## Packages

- **[@krapht/tiered-loader-runtime](./packages/runtime)** - Client-side loading
  orchestration
- **[@krapht/tiered-loader-babel](./packages/babel)** - Babel plugin for code
  transformation
- **[@krapht/tiered-loader-webpack](./packages/webpack)** - Webpack plugin for
  bundle splitting
- **[@krapht/tiered-loader-analyzer](./packages/analyzer)** - Dependency graph
  analysis and optimization

## Contributing

Read the
[contributing guide](https://github.com/mimshins/tiered-loader/blob/main/CONTRIBUTING.md)
to learn about our development process, how to propose bug fixes and
improvements, and how to build and test your changes.

## License

This project is licensed under the terms of the
[MIT license](https://github.com/mimshins/tiered-loader/blob/main/LICENSE).
