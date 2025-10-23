// data/data.ts
// -------------------------------
// Types

export type Consultation = {
  name: string;
  email: string;
  type: string;
  time: string;
  date: string;
};

export type Notification = {
  message: string;
  time: string;
};

export type PerformanceDataPoint = {
  name: string;
  value: number;
};

export type Student = {
  id: number;
  name: string;
  email: string;
  course: string;
  status: "Excelling" | "Thriving" | "Struggling" | "In-crisis";
  enrollmentDate: string;
  graduationDate: string;
};

export type SimpleStudent = {
  id: number;
  name: string;
  email: string;
  department: string;
  status: "Excelling" | "Thriving" | "Struggling" | "In-crisis";
};

export type AgendaData = {
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  type: string;
  location: string;
  description?: string;
};

// -------------------------------
// Dashboard Data

export const stackedChartData = [
  { name: "Mon", "Current Week": 165, "Last Week": 33 },
  { name: "Tues", "Current Week": 85, "Last Week": 13 },
  { name: "Wed", "Current Week": 105, "Last Week": 60 },
  { name: "Thu", "Current Week": 80, "Last Week": 65 },
  { name: "Fri", "Current Week": 205, "Last Week": 25 },
];

export const flaggedStudentsChartData: PerformanceDataPoint[] = [
  { name: "Injured", value: 15 },
  { name: "Ill", value: 5 },
];
export const flaggedStudentsTotal = 20;

export const consultations: Consultation[] = [
  { name: "John Dela Cruz", email: "johndelacruz@umak.edu.ph", type: "Counseling", time: "1:30 AM", date: "08/16/2025" },
  { name: "Isabella Cruz", email: "isabellacruz@umak.edu.ph", type: "Routine Interview", time: "4:30 PM", date: "08/18/2025" },
  { name: "Ramon Villanueva", email: "ramonvillanueva@umak.edu.ph", type: "Routine Interview", time: "7:30 AM", date: "08/21/2025" },
  { name: "Clarisse Dela Rosa", email: "clarissedelarosa@umak.edu.ph", type: "Counseling", time: "3:00 PM", date: "08/24/2025" },
  { name: "Miguel Santos", email: "miguelsantos@umak.edu.ph", type: "Counseling", time: "1:00 PM", date: "08/25/2025" },
  { name: "Jasmine Mercado", email: "jasminemercado@umak.edu.ph", type: "Counseling", time: "11:30 AM", date: "08/28/2025" },
];

export const previousConsultations: Consultation[] = [
  { name: "Alice Brown", email: "alicebrown@gmail.com", type: "Meeting", time: "1:00 PM - 2:00 PM", date: "2025-10-10" },
  { name: "Bob Green", email: "bobgreen@gmail.com", type: "Consultation", time: "2:00 PM - 3:00 PM", date: "2025-10-12" },
];

export const studentPerformanceData: PerformanceDataPoint[] = [
  { name: "Excellent", value: 15 },
  { name: "Good", value: 10 },
  { name: "Average", value: 5 },
];

export const notifications: Notification[] = [
  { message: "New consultation scheduled", time: "2 mins ago" },
  { message: "Student flagged for review", time: "1 hour ago" },
  { message: "Monthly report is ready", time: "1 day ago" },
];

// -------------------------------
// Students Data (Detailed)
export const students: Student[] = [
  { id: 1, name: "John Doe", email: "johndoe@example.com", course: "BSCS", status: "Excelling", enrollmentDate: "2020-06-01", graduationDate: "2024-06-01" },
  { id: 2, name: "Jane Smith", email: "janesmith@example.com", course: "BSIT", status: "Thriving", enrollmentDate: "2021-06-01", graduationDate: "2025-06-01" },
  { id: 3, name: "Alice Brown", email: "alicebrown@example.com", course: "BSIT", status: "Struggling", enrollmentDate: "2019-06-01", graduationDate: "2023-06-01" },
  { id: 4, name: "Bob Green", email: "bobgreen@example.com", course: "BSCS", status: "In-crisis", enrollmentDate: "2018-06-01", graduationDate: "2022-06-01" },
  { id: 5, name: "Sara White", email: "sarawhite@example.com", course: "BSCS", status: "Struggling", enrollmentDate: "2022-06-01", graduationDate: "2026-06-01" },
  { id: 6, name: "Chris Lee", email: "chrislee@example.com", course: "BSEMC", status: "Excelling", enrollmentDate: "2021-08-15", graduationDate: "2025-08-15" },
  { id: 7, name: "Patricia Garcia", email: "patriciagarcia@example.com", course: "BSCS", status: "Thriving", enrollmentDate: "2020-08-15", graduationDate: "2024-08-15" },
  { id: 8, name: "Michael Martinez", email: "michaelmartinez@example.com", course: "BSIT", status: "In-crisis", enrollmentDate: "2023-01-20", graduationDate: "2027-01-20" },
  { id: 9, name: "Linda Rodriguez", email: "lindarodriguez@example.com", course: "BSEMC", status: "Excelling", enrollmentDate: "2019-08-15", graduationDate: "2023-08-15" },
  { id: 10, name: "James Wilson", email: "jameswilson@example.com", course: "BSCS", status: "Struggling", enrollmentDate: "2022-08-15", graduationDate: "2026-08-15" },
];

// -------------------------------
// Simple Students Data (For StudentContent.tsx)
export const simpleStudents: SimpleStudent[] = [
  {
    id: 1,
    name: "John Doe",
    email: "johndoe@gmail.com",
    department: "Computer Science",
    status: "Excelling",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "janesmith@gmail.com",
    department: "Information Technology",
    status: "Thriving",
  },
  {
    id: 3,
    name: "Michael Cruz",
    email: "michaelcruz@gmail.com",
    department: "Information Systems",
    status: "Struggling",
  },
  {
    id: 4,
    name: "Anna Dela Cruz",
    email: "annadelacruz@gmail.com",
    department: "Computer Engineering",
    status: "In-crisis",
  },
];

// -------------------------------
// Schedule / Agenda Data
export const agendas: AgendaData[] = [
  {
    title: "Project Consultation",
    date: "2025-10-18",
    startTime: "9:00 AM",
    endTime: "10:00 AM",
    type: "Meeting",
    location: "Online",
    description: "Discuss project requirements and milestones.",
  },
  {
    title: "Routine Interview",
    date: "2025-10-19",
    startTime: "11:00 AM",
    endTime: "12:00 PM",
    type: "Routine Interview",
    location: "Face to Face",
    description: "Interview session with candidate.",
  },
];
