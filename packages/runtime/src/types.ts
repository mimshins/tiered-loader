import type { Tier } from "@repo/common";

export type ModuleLoader<TModule> = () => Promise<TModule>;

export type { Tier };

export type LoaderOptions = {
  /**
   * Enable debug logging.
   */
  debug?: boolean;

  /**
   * Timeout for tier loading in Milliseconds.
   */
  timeout?: number;

  /**
   * Custom tier configuration.
   */
  tiers?: TierConfig;
};

export type TierConfig = {
  /**
   * Size budget for critical tier (tier 1) in bytes.
   */
  criticalTierBudget?: number;

  /**
   * Size budget for display tier (tier 2) in bytes.
   */
  displayTierBudget?: number;

  /**
   * Size budget for deferred tier (tier 3) in bytes.
   */
  deferredTierBudget?: number;
};

export type DeferredModuleInterface<TModule> = {
  /**
   * Load the module and return a promise.
   */
  load(): Promise<TModule>;

  /**
   * Execute callback when module is ready.
   */
  onReady<R>(callback: (module: TModule) => R): Promise<R>;

  /**
   * Check if module is already loaded.
   */
  isLoaded(): boolean;
};
