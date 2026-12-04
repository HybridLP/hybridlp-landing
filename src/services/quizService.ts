import api from "../utils/api";

export interface QuizMeta {
  totalQuestions: number;
  subjects: string[];
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  subject: string;
  question: string;
  options: QuizOption[];
}

export interface QuizStartResponse {
  sessionId: string;
  totalQuestions: number;
  questions: QuizQuestion[];
}

export interface QuizBreakdownItem {
  questionId: string;
  subject: string;
  question: string;
  userChoice: string | null;
  userChoiceText: string | null;
  correctOptionId: string;
  correctOptionText: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizSubmitResponse {
  score: number;
  total: number;
  percentage: number;
  classification: string;
  breakdown: QuizBreakdownItem[];
}

export interface DailyChallenge {
  dayNumber: number;
  code: string;
  theme: string;
  topic: string;
  scenario: string;
  question: string;
  promptTitle: string;
  options: QuizOption[];
}

export interface DailyChallengeListResponse {
  activeDay: number;
  totalDays: number;
  challenges: DailyChallenge[];
}

export interface DailyChallengeResult {
  dayNumber: number;
  code: string;
  isCorrect: boolean;
  selectedOption: string;
  selectedText: string;
  correctOption: string;
  correctText: string;
  explanation: string;
  authorities: string[];
}

export const quizService = {
  getMeta: async (): Promise<QuizMeta> => {
    const res = await api.get<{ success: boolean; data: QuizMeta }>("/quiz/meta");
    return res.data.data;
  },

  start: async (payload: {
    count: number;
    subject: string;
    username: string;
    excludeIds?: string[];
  }): Promise<QuizStartResponse> => {
    const res = await api.post<{ success: boolean; data: QuizStartResponse }>("/quiz/start", payload);
    return res.data.data;
  },

  submit: async (payload: {
    sessionId: string;
    answers: Record<string, string>;
  }): Promise<QuizSubmitResponse> => {
    const res = await api.post<{ success: boolean; data: QuizSubmitResponse }>("/quiz/submit", payload);
    return res.data.data;
  },

  getDailyChallenges: async (): Promise<DailyChallengeListResponse> => {
    const res = await api.get<{ success: boolean; data: DailyChallengeListResponse }>("/quiz/daily");
    return res.data.data;
  },

  submitDailyChallenge: async (payload: {
    dayNumber: number;
    selectedOption: string;
  }): Promise<DailyChallengeResult> => {
    const res = await api.post<{ success: boolean; data: DailyChallengeResult }>("/quiz/daily/submit", payload);
    return res.data.data;
  },
};
