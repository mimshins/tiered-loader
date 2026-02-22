export type WebpackPluginOptions = {
  /**
   * Tier budget configuration.
   */
  budgets?: {
    criticalPathTier?: number;
    displayCriticalTier?: number;
    postDisplayTier?: number;
  };

  /**
   * Output manifest file name.
   */
  manifestFile?: string;

  /**
   * Fail build on budget violation.
   */
  failOnBudget?: boolean;
};
