
export interface TestCase {
  input: any[];
  expected: any;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  testCases: TestCase[];
  requireNewReference?: boolean;
}

export interface TestResult extends TestCase {
  actual: any;
  passed: boolean;
  error?: string | null;
}
