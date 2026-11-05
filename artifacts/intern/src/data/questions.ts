import type { Question, Role, RoleId } from "./types";
import { accountingQuestions } from "./accounting";
import { aerospaceQuestions } from "./aerospace";
import { salesQuestions } from "./sales";
import { electricalQuestions } from "./electrical";
import { mechanicalQuestions } from "./mechanical";
import { pmQuestions } from "./pm";
import { sweQuestions } from "./swe";
import { supplyChainQuestions } from "./supply-chain";

export type { Question, Role, RoleId, MindMap, MindMapBranch, QuestionCategory } from "./types";

/** sorted a-z by name */
export const roles: Role[] = [
  { id: "accounting", name: "accounting & finance", tagline: "count. reconcile. value." },
  { id: "aero", name: "aerospace engineer", tagline: "lift. thrust. orbit." },
  { id: "bd", name: "business development & sales", tagline: "prospect. pitch. close." },
  { id: "ee", name: "electrical engineer", tagline: "design. probe. power." },
  { id: "me", name: "mechanical engineer", tagline: "model. stress. build." },
  { id: "pm", name: "product manager", tagline: "prioritize. ship. measure." },
  { id: "swe", name: "software engineer", tagline: "think. build. debug." },
  { id: "scm", name: "supply chain & logistics", tagline: "plan. source. deliver." },
].sort((a, b) => a.name.localeCompare(b.name)) as Role[];

export const questionsByRole: Record<RoleId, Question[]> = {
  accounting: accountingQuestions,
  aero: aerospaceQuestions,
  bd: salesQuestions,
  ee: electricalQuestions,
  me: mechanicalQuestions,
  pm: pmQuestions,
  swe: sweQuestions,
  scm: supplyChainQuestions,
};

export function getQuestions(role: RoleId): Question[] {
  return questionsByRole[role];
}
