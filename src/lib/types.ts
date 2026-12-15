export interface ExerciseFile {
  id: string;
  name: string;
  language: string;
  content: string;
  isMain: boolean;
}

export interface ExerciseTestCase {
  id: string;
  input: string;
  expectedOutput: string;
  description?: string;
}

export interface ExerciseHint {
  id: string;
  content: string;
  order: number;
}

export interface Exercise {
  id: string;
  slug: string;
  title: string;
  description: string;
  instructions: string;
  language: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  tags: string[];
  files: ExerciseFile[];
  expectedOutput: string;
  previewMode: "live" | "static" | "unavailable";
  testCases: ExerciseTestCase[];
  hints: ExerciseHint[];
  explanation: string;
  referenceLinks: { title: string; url: string }[];
  image?: string;
  isPublished: boolean;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
  order: number;
}

export interface ExerciseStats {
  total: number;
  completed: number;
  inProgress: number;
  languages: number;
}

export interface DashboardData {
  stats: ExerciseStats;
  recentAdded: Exercise[];
  recentUpdated: Exercise[];
  languages: { name: string; count: number }[];
}