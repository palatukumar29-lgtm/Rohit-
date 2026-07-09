export interface Note {
  id: string;
  title: string;
  subject: string;
  classLevel: string; // e.g., "Class 10", "Class 12", "NEET Batch"
  pdfUrl: string;
  uploadDate: string;
  size: string;
}

export interface Homework {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  description: string;
  dueDate: string;
  assignedDate: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Important' | 'General' | 'Academic' | 'Exam';
}

export interface ExamSchedule {
  id: string;
  examName: string;
  classLevel: string;
  subject: string;
  date: string;
  time: string;
  syllabus: string;
}

export interface TestResult {
  id: string;
  studentRoll: string;
  studentName: string;
  classLevel: string;
  examName: string;
  subject: string;
  marksObtained: number;
  totalMarks: number;
  rank: number;
}

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  classLevel: string;
  phone: string;
  attendancePercentage: number;
  feeStatus: 'Paid' | 'Unpaid' | 'Pending';
  feeDueAmount: number;
  registrationDate?: string;
  gender?: string;
  email?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'Classroom' | 'Events' | 'Toppers' | 'Inauguration';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Admission' | 'Classes' | 'Fees' | 'General';
}

export interface RegistrationSubmission {
  id: string;
  studentName: string;
  fatherName: string;
  classLevel: string;
  phone: string;
  email: string;
  address: string;
  prevSchool: string;
  prevPercentage: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface AdmissionSubmission {
  id: string;
  studentName: string;
  fatherName: string;
  motherName: string;
  dob: string;
  gender: string;
  classLevel: string;
  phone: string;
  email: string;
  address: string;
  academicYear: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}
