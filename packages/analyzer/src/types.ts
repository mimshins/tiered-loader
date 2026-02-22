import type { Tier } from "@repo/common";

export type DependencyNode = {
  /**
   * Module identifier.
   */
  id: string;

  /**
   * Module file path.
   */
  path: string;

  /**
   * Assigned tier.
   */
  tier: Tier;

  /**
   * Module size in bytes.
   */
  size: number;

  /**
   * Direct dependencies.
   */
  dependencies: string[];

  /**
   * Modules that depend on this one.
   */
  dependents: string[];

  /**
   * Import type (static, display, afterDisplay, conditional).
   */
  importType: "static" | "display" | "afterDisplay" | "conditional";
};

export type DependencyGraph = {
  /**
   * All nodes in the graph.
   */
  nodes: Map<string, DependencyNode>;

  /**
   * Entry point modules.
   */
  entryPoints: string[];

  /**
   * Total size per tier.
   */
  tierSizes: Record<Tier, number>;
};
