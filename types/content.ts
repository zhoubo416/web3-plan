export type ResourceItem = {
  id: string;
  title: string;
  url: string;
  summary: string;
  tags: string[];
  sectionId: string; // Add sectionId to ResourceItem
};

export type ProgressItem = {
  id: string;
  userId?: string;
  itemId: string;
  type: string;
  value: string;
  createdAt: string;
  updatedAt: string;
};

export type ResourceSection = {
  id: string;
  title: string;
  description: string;
  items: ResourceItem[];
};

export type ProjectTemplate = {
  id: string;
  title: string;
  level: string;
  goal: string;
  stack: string[];
  features: string[];
  tasks?: string[];
  deliverables: string[];
};

export type InterviewSection = {
  id: string;
  title: string;
  questions: string[];
};

export type JobChecklistGroup = {
  id: string;
  title: string;
  items: string[];
};

export type SalaryRoleRange = {
  id: string;
  role: string;
  avg: string;
  min: string;
  max: string;
  note?: string;
};

export type SalarySignal = {
  id: string;
  title: string;
  detail: string;
};

export type SalaryTarget = {
  id: string;
  title: string;
  range: string;
  note: string;
};

export type SalaryOutlook = {
  updated: string;
  currency: string;
  roleRanges: SalaryRoleRange[];
  targets: SalaryTarget[];
  remoteSignals: SalarySignal[];
  notes: string[];
  sources: string[];
};
