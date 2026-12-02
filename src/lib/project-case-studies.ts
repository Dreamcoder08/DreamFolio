import caseStudiesData from "../data/project-case-studies.json" with { type: "json" };

export interface ProjectSignalMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  eyebrow: string;
  challenge: string;
  approach: string;
  outcome: string;
  evidence: string[];
  signals: string[];
  metrics: ProjectSignalMetric[];
  cardImpact: string;
  highlightRank: number;
}

const projectCaseStudies: Record<string, ProjectCaseStudy> = caseStudiesData;

export function getProjectCaseStudy(
  projectId: string,
): ProjectCaseStudy | undefined {
  return projectCaseStudies[projectId];
}

export function getProjectHighlightRank(projectId: string): number {
  return (
    projectCaseStudies[projectId]?.highlightRank ?? Number.MAX_SAFE_INTEGER
  );
}
