export type Page = 'overview' | 'learning' | 'practice' | 'attendance' | 'submissions' | 'projects' | 'journey';
export type Resource = {
  id: string;
  module_id: string;
  title: string;
  kind: string;
  format: string;
  description: string;
  byte_length: number;
  version?: string;
  view_revision?: string;
};
export type Practical = { id: string; module_id: string; title: string; description: string };
export type Submission = {
  submission_id: string;
  practical_id: string;
  student_id: string;
  state: string;
  submitted_at: string;
  feedback: string;
  reviewed_at: string | null;
  artifact: { sha256: string };
  student?: { name: string; hcl_id: string };
  explanation?: string;
  repository_url?: string;
  attachment_name?: string | null;
};
export type AttendanceRecord = { date: string; status: string; source_status: string };
export type Student = {
  student_id: string;
  hcl_id: string;
  name: string;
  campus: string;
  training_batch: string;
  account_state?: string;
  attendance?: Attendance;
};
export type Attendance = {
  present: number;
  absent: number;
  unmarked: number;
  eligible: number;
  percentage: number | null;
  provisional: boolean;
  records: AttendanceRecord[];
};
export type Dashboard = {
  student: Student;
  attendance: Attendance;
  modules: {
    id: string;
    number: string;
    title: string;
    tag: string;
    description: string;
    color: string;
  }[];
  resources: Resource[];
  practicals: Practical[];
  submissions: Submission[];
  grades: {
    grade_id: string;
    title: string;
    kind: string;
    score: number;
    maximum: number;
    submitted_at: string;
    status: string;
  }[];
  progress: { resource_id: string; state: string; resource_version?: string; current_version?: boolean }[];
  learning: { completed: number; required: number };
  project: null;
  upcoming_tests: unknown[];
  demo: boolean;
  storage_mode: string;
  identity_verified?: boolean;
  source_updated_at: string | null;
  imported_at: string | null;
};
export type Auth = { token: string; role: 'student' | 'faculty' | 'demo' };
export type Question = { id: string; topic: string; prompt: string; options: string[] };
export type PracticeResult = {
  score: number;
  maximum: number;
  official: boolean;
  saved: boolean;
  checks: { question_id: string; correct: boolean; answer: number; explanation: string }[];
};
