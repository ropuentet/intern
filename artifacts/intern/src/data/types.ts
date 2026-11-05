export type RoleId = "accounting" | "aero" | "bd" | "ds" | "ee" | "me" | "mle" | "pm" | "quant" | "swe" | "scm";

export type QuestionCategory =
  | "behavioral"
  | "situational"
  | "technical"
  | "motivational";

export interface MindMapBranch {
  /** short stage / step label, e.g. "situation" */
  label: string;
  /** 1-3 tiny cue phrases under the branch */
  points: string[];
}

export interface MindMap {
  /** the answer framework at the root, e.g. "star", "circles", "clarify → design → scale" */
  core: string;
  /** 3-5 ordered branches that form the structure of an ideal answer */
  branches: MindMapBranch[];
  /** 3-6 keywords worth saying out loud */
  keywords: string[];
}

export interface Question {
  id: string;
  role: RoleId;
  category: QuestionCategory;
  text: string;
  map: MindMap;
}

export interface Role {
  id: RoleId;
  name: string;
  /** one short lowercase line */
  tagline: string;
}
