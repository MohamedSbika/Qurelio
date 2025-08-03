export enum EvaluationStatus {
  NON_COMPLIANT = 'Non Compliant',
  PARTIALLY_COMPLIANT = 'Partially Compliant',
  MOSTLY_COMPLIANT = 'Mostly Compliant',
  FULLY_COMPLIANT = 'Fully Compliant',
  NON_APPLICABLE = 'Non Applicable',
}

export interface ChecklistItem {
  chapter: string;
  article: string;
  criteria: string;
  evaluation: EvaluationStatus;
  compliancePercentage: number;
  complianceStatus: string;
  referenceEvidence: string;
  notes: string;
}

export interface NonConformity {
  chapter: string;
  article: string;
  criteria: string;
  evaluation: EvaluationStatus;
  compliancePercentage: number;
  complianceStatus: string;
  referenceEvidence: string;
  notes: string;
}

export interface ComplianceReport {
  standardName: string;
  standardVersion: string;
  timestamp: Date;
  checklist: ChecklistItem[];
  nonConformities: NonConformity[];
  overallCompliancePercentage: number;
}
export interface ChapterNonConformity {
  chapter: string;
  chapterNum: number; // Add chapter number
  percentage: number;
  totalQuestions: number;
}

export interface ArticleCompliance {
  articleNum: number;
  articleName: string;
  percentage: number;
  totalQuestions: number;
}
export interface ISOStandard {
  _id: string;
  name: string;
  description: string;
  version: string;
  category: string;
  requirements: string[];
}

export interface Chapter {
  _id: string;
  num: number;
  name: string;
  isoStandard: string;
}

export interface Article {
  _id: string;
  num: number;
  name: string;
  chapter: string;
}

export interface Question {
  _id: string;
  number: number;
  qst: string;
  evaluation: EvaluationStatus;
  observation?: string;
  note: number;
  article: string;
}
export interface Report {
  id: string;
  standardId: string;
  name: string;
  fileUrl: string;
  createdAt: string;
}