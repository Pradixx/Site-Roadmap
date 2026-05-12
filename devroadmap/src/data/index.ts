import type { RoadmapMeta, Phase } from './types';
import { javaPhases } from './java';
import { nodePhases } from './node';
import { pythonPhases } from './python';
import { goPhases } from './go';

const phasesMap: Record<string, Phase[]> = {
  java: javaPhases,
  node: nodePhases,
  python: pythonPhases,
  go: goPhases,
};

export function getPhases(id: string): Phase[] | null {
  return phasesMap[id] ?? null;
}

export const roadmaps: RoadmapMeta[] = [
  {
    id: 'java',
    title: 'Java',
    description: 'Trilha de aprendizado para desenvolvimento backend com Java',
    area: 'backend',
    color: '#E76F00',
    totalPhases: 7,
    totalNodes: 28,
  },
  {
    id: 'node',
    title: 'Node.js',
    description: 'Trilha de aprendizado para desenvolvimento backend com Node.js',
    area: 'backend',
    color: '#3D9970',
    totalPhases: 6,
    totalNodes: 20,
  },
  {
    id: 'python',
    title: 'Python',
    description: 'Trilha de aprendizado para desenvolvimento backend com Python',
    area: 'backend',
    color: '#3B7FCC',
    totalPhases: 6,
    totalNodes: 20,
  },
  {
    id: 'go',
    title: 'Go',
    description: 'Trilha de aprendizado para desenvolvimento backend com Go',
    area: 'backend',
    color: '#00ACD7',
    totalPhases: 5,
    totalNodes: 17,
  },
];
