export type RoadmapTask = {
  id: string;
  title: string;
  detail?: string;
};

export type RoadmapPhase = {
  id: string;
  title: string;
  duration: string;
  goal: string;
  valueTips?: string[];
  tasks: RoadmapTask[];
};

export type Roadmap = {
  meta: {
    title: string;
    subtitle: string;
    target: string;
    duration: string;
  };
  phases: RoadmapPhase[];
};
