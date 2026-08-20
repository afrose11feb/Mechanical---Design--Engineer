export type ProjectCategory = 'all' | 'fan' | 'sheet-metal' | 'assembly' | 'drawing';

export type CADSoftware = 'Creo' | 'AutoCAD' | 'SolidWorks';

export interface ProjectDetails {
  projectTypeBadge: string;
  projectOverview: string;
  designObjectives: string[];
  mainComponents: {
    name: string;
    description: string;
    materialOrSpec?: string;
  }[];
  designMethodology: string[];
  dfmConsiderations: string[];
  engineeringOutcomes: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  software: CADSoftware[];
  model3dType?: 'gearbox' | 'bracket' | 'gripper' | 'manifold';
  placeholderType: 'ceiling-fan' | 'sheet-metal' | 'assembly' | 'drawing';
  highlights?: string[];
  details?: ProjectDetails;
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    proficiency: number;
    level: 'Expert' | 'Advanced' | 'Proficient';
    experienceYears: string;
    description: string;
    tags: string[];
    isHighlighted?: boolean;
  }[];
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  employmentType: string;
  description: string;
  keyResponsibilities: string[];
  keyAchievements: string[];
  toolsUsed: string[];
}

export interface DraftingStandard {
  standard: string;
  organization: string;
  description: string;
}

export interface PrimarySoftwareInfo {
  name: string;
  experience: string;
  proficiency: number;
  specialties: string[];
  certifications: string[];
}

export interface SheetMetalSkill {
  title: string;
  detail: string;
  icon: string;
}

export interface CADProfileData {
  primarySoftware: PrimarySoftwareInfo[];
  draftingStandards: DraftingStandard[];
  sheetMetalExpertise: SheetMetalSkill[];
}
