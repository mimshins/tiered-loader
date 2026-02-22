export interface BabelPluginOptions {
  /**
   * Enable debug output.
   */
  debug?: boolean;

  /**
   * Output path for dependency graph.
   */
  outputPath?: string;

  /**
   * Tier budgets for validation.
   */
  budgets?: {
    criticalPathTier?: number;
    displayCriticalTier?: number;
    postDisplayTier?: number;
  };
}
