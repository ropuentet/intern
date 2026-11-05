import type { Question, Role, RoleId } from "./types";
import { pmQuestions } from "./pm";
import { sweQuestions } from "./swe";
import { accountingQuestions } from "./accounting";

export type { Question, Role, RoleId, MindMap, MindMapBranch, QuestionCategory } from "./types";

export const roles: Role[] = [
  { id: "pm", name: "product manager", tagline: "prioritize. ship. measure." },
  { id: "swe", name: "software engineer", tagline: "think. build. debug." },
  { id: "accounting", name: "accounting", tagline: "count. reconcile. advise." },
];

export const questionsByRole: Record<RoleId, Question[]> = {
  pm: pmQuestions,
  swe: sweQuestions,
  accounting: accountingQuestions,
};

export function getQuestions(role: RoleId): Question[] {
  return questionsByRole[role];
}
