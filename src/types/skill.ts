export type SkillCategoryIcon =
  | "frontend"
  | "ui"
  | "integrations"
  | "backend"
  | "graphics"
  | "tools";

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillCategoryIcon;
  skills: string[];
}
