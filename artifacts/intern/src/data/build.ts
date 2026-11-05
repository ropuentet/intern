import type { Question, QuestionCategory, RoleId } from "./types";

export type Branch = [label: string, points: string[]];
export type Entry = [
  category: QuestionCategory,
  text: string,
  core: string,
  branches: Branch[],
  keywords: string[],
];

export const BEH = "behavioral" as const;
export const SIT = "situational" as const;
export const TEC = "technical" as const;
export const MOT = "motivational" as const;

export function makeBank(role: RoleId, entries: Entry[]): Question[] {
  return entries.map(([category, text, core, branches, keywords], i) => ({
    id: `${role}-${String(i + 1).padStart(2, "0")}`,
    role,
    category,
    text,
    map: {
      core,
      branches: branches.map(([label, points]) => ({ label, points })),
      keywords,
    },
  }));
}
