// User and Authentication Types
export enum UserRole {
  ADMIN = "admin",
  MANAGER = "manager",
  EMPLOYEE = "employee",
}

export interface User {
  id: number;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface SafeUser extends Omit<User, "password"> {}

// Employee Types
export interface Employee {
  id: number;
  userId: number;
  name: string;
  departmentId: number;
  position: string;
  hireDate: Date;
  managerId?: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface EmployeeWithRelations extends Employee {
  user?: SafeUser;
  department?: Department;
  manager?: Employee;
  subordinates?: Employee[];
}

// Department Types
export interface Department {
  id: number;
  name: string;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Performance Metrics Types
export enum MetricType {
  TASK_COMPLETION = "task_completion",
  QUALITY_SCORE = "quality_score",
  ATTENDANCE = "attendance",
  GOAL_ACHIEVEMENT = "goal_achievement",
  CUSTOM = "custom",
}

export interface PerformanceMetric {
  id: number;
  employeeId: number;
  metricType: MetricType;
  value: number;
  date: Date;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Task Types
export enum TaskStatus {
  TODO = "todo",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

export interface Task {
  id: number;
  employeeId: number;
  title: string;
  description?: string | null;
  status: TaskStatus;
  completedAt?: Date | null;
  deadline?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// Goal Types
export interface Goal {
  id: number;
  employeeId: number;
  title: string;
  description?: string | null;
  target: number;
  current: number;
  deadline: Date;
  createdAt: Date;
  updatedAt: Date;
}

// AI Insights Types
export interface AIInsight {
  id: number;
  employeeId: number;
  insightText: string;
  recommendations: string;
  generatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Attendance Types
export enum AttendanceStatus {
  PRESENT = "present",
  ABSENT = "absent",
  LATE = "late",
  LEAVE = "leave",
}

export interface Attendance {
  id: number;
  employeeId: number;
  date: Date;
  checkIn?: Date | null;
  checkOut?: Date | null;
  status: AttendanceStatus;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Dashboard Types
export interface DashboardStats {
  totalEmployees: number;
  totalDepartments: number;
  averagePerformance: number;
  tasksCompleted: number;
  tasksInProgress: number;
  tasksPending: number;
  attendanceRate: number;
  topPerformers: EmployeePerformance[];
}

export interface EmployeePerformance {
  employee: EmployeeWithRelations;
  overallScore: number;
  taskCompletionRate: number;
  attendanceRate: number;
  goalAchievementRate: number;
  recentMetrics: PerformanceMetric[];
}

export interface DepartmentPerformance {
  department: Department;
  employeeCount: number;
  averageScore: number;
  taskCompletionRate: number;
  attendanceRate: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm extends LoginForm {
  name: string;
  role: UserRole;
}

export interface EmployeeForm {
  name: string;
  email: string;
  departmentId: number;
  position: string;
  hireDate: Date;
  managerId?: number | null;
  role: UserRole;
}

export interface MetricForm {
  employeeId: number;
  metricType: MetricType;
  value: number;
  date: Date;
  notes?: string;
}

export interface TaskForm {
  employeeId: number;
  title: string;
  description?: string;
  deadline?: Date;
}

export interface GoalForm {
  employeeId: number;
  title: string;
  description?: string;
  target: number;
  current: number;
  deadline: Date;
}

// Chart Data Types
export interface ChartData {
  label: string;
  value: number;
}

export interface TimeSeriesData {
  date: string;
  value: number;
}

export interface MultiSeriesData {
  date: string;
  [key: string]: string | number;
}

// Filter Types
export interface EmployeeFilter {
  departmentId?: number;
  managerId?: number;
  role?: UserRole;
  search?: string;
}

export interface MetricsFilter {
  employeeId?: number;
  departmentId?: number;
  metricType?: MetricType;
  startDate?: Date;
  endDate?: Date;
}

export interface DateRangeFilter {
  startDate: Date;
  endDate: Date;
}
