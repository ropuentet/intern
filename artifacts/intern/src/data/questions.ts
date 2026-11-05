import type { Question, Role, RoleId } from "./types";
import { accountingQuestions } from "./accounting";
import { aerospaceQuestions } from "./aerospace";
import { salesQuestions } from "./sales";
import { dataScienceQuestions } from "./data-science";
import { electricalQuestions } from "./electrical";
import { mechanicalQuestions } from "./mechanical";
import { mlEngineeringQuestions } from "./ml-engineering";
import { pmQuestions } from "./pm";
import { quantQuestions } from "./quant";
import { sweQuestions } from "./swe";
import { supplyChainQuestions } from "./supply-chain";

export type { Question, Role, RoleId, MindMap, MindMapBranch, QuestionCategory } from "./types";

/** sorted a-z by name */
export const roles: Role[] = [
  { id: "accounting", name: "accounting & finance", tagline: "count. reconcile. value." },
  { id: "aero", name: "aerospace engineer", tagline: "lift. thrust. orbit." },
  { id: "bd", name: "business development & sales", tagline: "prospect. pitch. close." },
  { id: "ds", name: "data scientist", tagline: "query. model. explain." },
  { id: "ee", name: "electrical engineer", tagline: "design. probe. power." },
  { id: "mle", name: "machine learning engineer", tagline: "train. ship. monitor." },
  { id: "me", name: "mechanical engineer", tagline: "model. stress. build." },
  { id: "pm", name: "product manager", tagline: "prioritize. ship. measure." },
  { id: "quant", name: "quantitative researcher / trader", tagline: "price. size. hedge." },
  { id: "swe", name: "software engineer", tagline: "think. build. debug." },
  { id: "scm", name: "supply chain & logistics", tagline: "plan. source. deliver." },
].sort((a, b) => a.name.localeCompare(b.name)) as Role[];

export const questionsByRole: Record<RoleId, Question[]> = {
  accounting: accountingQuestions,
  aero: aerospaceQuestions,
  bd: salesQuestions,
  ds: dataScienceQuestions,
  ee: electricalQuestions,
  me: mechanicalQuestions,
  mle: mlEngineeringQuestions,
  pm: pmQuestions,
  quant: quantQuestions,
  swe: sweQuestions,
  scm: supplyChainQuestions,
};

export function getQuestions(role: RoleId): Question[] {
  return questionsByRole[role];
}
