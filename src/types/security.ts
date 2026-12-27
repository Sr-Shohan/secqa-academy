export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ModuleCategory =
  | 'Foundations'
  | 'Auth & Access'
  | 'Injection & XSS'
  | 'API & Logic'
  | 'Config & Ops'
  | 'CEH & Bug Bounty';

export type PlaygroundLabId =
  | 'sqli'
  | 'xss'
  | 'idor'
  | 'jwt'
  | 'headers'
  | 'logic'
  | 'ssrf'
  | 'otp'
  | 'csrf';

export interface TestStep {
  step: string;
  detail: string;
  example?: string;
}

export interface QaTestCase {
  id: string;
  title: string;
  input: string;
  expectedSecure: string;
  redFlag: string;
}

export interface PayloadItem {
  label: string;
  value: string;
  note: string;
}

export interface ModuleQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SecurityModule {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  level: DifficultyLevel;
  estimatedTime: string;
  category: ModuleCategory;
  owaspRef: string;
  playgroundLab?: PlaygroundLabId;
  whatItIs: string;
  whyQaCares: string;
  howToTest: TestStep[];
  qaTestCases: QaTestCase[];
  payloads: PayloadItem[];
  devFix: {
    summary: string;
    language: string;
    vulnerableCode: string;
    secureCode: string;
  };
  quiz: ModuleQuiz;
}

export interface ChecklistItem {
  id: string;
  category: ModuleCategory;
  title: string;
  howToVerify: string;
  severity: 'Critical' | 'High' | 'Medium';
  moduleSlug: string;
}
