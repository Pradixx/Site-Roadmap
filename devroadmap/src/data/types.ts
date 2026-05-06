export interface DeepItem {
  title: string;
  desc: string;
  note?: string;
}

export interface Node {
  title: string;
  badge: 'intro' | 'quality' | 'pro' | 'advanced' | 'new';
  badgeLabel: string;
  desc: string;
  projectContext?: string;
  study: string[];
  deep: DeepItem[];
  tags: string[];
}

export interface Phase {
  phase: string;
  name: string;
  projectNote?: string;
  nodes: Node[];
}

export type NodeStatus = 'none' | 'progress' | 'done';
export type ProgressMap = Record<string, NodeStatus>;

export interface RoadmapMeta {
  id: string;
  title: string;
  description: string;
  area: string;
  color: string;
  totalPhases: number;
  totalNodes: number;
}
