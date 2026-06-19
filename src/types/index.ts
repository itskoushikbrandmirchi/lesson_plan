export interface LessonPlan {
  id: string;
  board: string;
  class: string;
  subject: string;
  chapterName: string;
  dateRange: string;
  timeAllocated: string;
  prerequisiteKnowledge: string;
  objectives: string[];
  learningOutcomes: string[];
  competencyFocus: string;
  briefDescription: string;
  teachingAids: string[];
  teachingMethods: string[];
  procedure: string[];
  supplementalActivities: string[];
  expectedOutcome: string;
  studentDeliverables: string;
  assessments: string;
}
