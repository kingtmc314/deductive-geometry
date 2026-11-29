import type { ComponentType } from "react";

export type SceneStep = {
  /** Short label shown in the proof column, e.g. "作輔助線". */
  title: string;
  /** The geometric statement for this step. */
  statement: string;
  /** DSE reason abbreviation, e.g. "alt. ∠s, AB // CD". */
  reason?: string;
  /** Optional extra explanation under the statement. */
  note?: string;
  /** Marks a step that goes beyond the DSE compulsory syllabus. */
  extra?: boolean;
};

export type Scene = {
  id: string;
  title: string;
  zh: string;
  /** One-line description under the scene title. */
  caption?: string;
  /** SVG viewBox; defaults to 0 0 760 520. */
  viewBox?: string;
  steps: SceneStep[];
  Figure: ComponentType;
};

export const DEFAULT_VIEWBOX = "0 0 760 520";
