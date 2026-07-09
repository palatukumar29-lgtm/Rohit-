import { 
  Note, Homework, Notice, ExamSchedule, TestResult, Student, 
  AttendanceRecord, GalleryItem, FAQItem, RegistrationSubmission, AdmissionSubmission 
} from './types';

// Seed data
export const INITIAL_COURSES = [
  {
    id: 'c1',
    title: 'Class 9 (Foundation)',
    duration: '1 Year Program',
    subjects: ['Mathematics', 'Science (Phy/Che/Bio)', 'Social Science', 'English'],
    description: 'Builds a strong concept base for school exams and future competitive exams like NTSE, Olympiads.',
    badge: 'Standard'
  },
  {
    id: 'c2',
    title: 'Class 10 (Board Target)',
    duration: '1 Year Program',
    subjects: ['Mathematics', 'Science (Phy/Che/Bio)', 'Social Science', 'English'],
    description: 'Comprehensive board exam preparation with weekly chapter tests, revision sessions, and mock board papers.',
    badge: 'Target Board'
  },
  {
    id: 'c3',
    title: 'Class 11 (Academic + Competitive)',
    duration: '1 Year / 2 Year Program',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
    description: 'Rigorous training covering complete school board curriculum synchronized with JEE / NEET basic foundation.',
    badge: 'Foundation Plus'
  },
  {
    id: 'c4',
    title: 'Class 12 (Board Target + Crash Course)',
    duration: '1 Year Program',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
    description: 'Focused preparation for board exams alongside intensive test series and competitive exam revision.',
    badge: 'Target Board + JEE/NEET'
  },
  {
    id: 'c5',
    title: 'JEE (Mains & Advanced) Batch',
    duration: '1 & 2 Year Target program',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    description: 'Exclusively structured for Engineering aspirants. Includes advanced problem-solving sheets, simulated computerized tests, and mock analysis.',
    badge: 'Engineering'
  },
  {
    id: 'c6',
    title: 'NEET Target Batch',
    duration: '1 & 2 Year Target program',
    subjects: ['Physics', 'Chemistry', 'Biology (Botany & Zoology)'],
    description: 'Comprehensive Medical entrance coaching focusing on NCERT-deep indexing, diagram analysis, and speed-accuracy enhancement tests.',
    badge: 'Medical'
  }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'n1',
    title: 'Kinematics & Motion in 1D - Formula Sheet',
    subject: 'Physics',
    classLevel: 'Class 11',
    pdfUrl: '#pdf-kinematics',
    uploadDate: '2026-07-08',
    size: '1.2 MB'
  },
  {
    id: 'n2',
    title: 'Quadratic Equations - Solved Examples',
    subject: 'Mathematics',
    classLevel: 'Class 10',
    pdfUrl: '#pdf-quadratic',
    uploadDate: '2026-07-07',
    size: '850 KB'
  },
  {
    id: 'n3',
    title: 'Chemical Bonding & Molecular Structure - Part 1',
    subject: 'Chemistry',
    classLevel: 'Class 11',
    pdfUrl: '#pdf-bonding',
    uploadDate: '2026-07-06',
    size: '2.4 MB'
  },
  {
    id: 'n4',
    title: 'Photosynthesis in Higher Plants - Short Notes',
    subject: 'Biology',
    classLevel: 'Class 11',
    pdfUrl: '#pdf-photosynthesis',
    uploadDate: '2026-07-05',
    size: '1.5 MB'
  },
  {
    id: 'n5',
    title: 'Electrostatics Complete Chapter Revision',
    subject: 'Physics',
    classLevel: 'Class 12',
    pdfUrl: '#pdf-electrostatics',
    uploadDate: '2026-07-04',
    size: '3.1 MB'
  },
  {
    id: 'n6',
    title: 'Real Numbers - NCERT Exemplar Solutions',
    subject: 'Mathematics',
    classLevel: 'Class 9',
    pdfUrl: '#pdf-realnumbers',
    uploadDate: '2026-07-03',
    size: '980 KB'
  }
];

export const INITIAL_HOMEWORK: Homework[] = [
  {
    id: 'hw1',
    title: 'Solve NCERT Exercise 3.2 - Linear Equations',
    subject: 'Mathematics',
    classLevel: 'Class 10',
    description: 'Solve questions 1 to 6 in your homework register. Show all step-by-step substitution and elimination solutions.',
    dueDate: '2026-07-12',
    assignedDate: '2026-07-09'
  },
  {
    id: 'hw2',
    title: 'Projectile Motion - Practice Sheet #3',
    subject: 'Physics',
    classLevel: 'Class 11',
    description: 'Complete the JEE-level numericals on projectile trajectory, horizontal range, and time of flight calculations.',
    dueDate: '2026-07-11',
    assignedDate: '2026-07-09'
  },
  {
    id: 'hw3',
    title: 'Nomenclature of Organic Compounds',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    description: 'Complete IUPAC naming exercises for the given 20 structures in Sheet A. Draw structural isomers of Hexyne.',
    dueDate: '2026-07-13',
    assignedDate: '2026-07-09'
  },
  {
    id: 'hw4',
    title: 'Structure of Human Heart & Blood Flow',
    subject: 'Biology',
    classLevel: 'Class 10',
    description: 'Draw a neat, fully labeled diagram of the human heart showing blood circulation path. Write a brief paragraph explaining double circulation.',
    dueDate: '2026-07-10',
    assignedDate: '2026-07-08'
  }
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'not1',
    title: 'Weekly Mock Test - Sunday, July 12',
    content: 'All students are hereby notified that the Weekly Mock Test will be held on Sunday, July 12, 2026. Timing: Class 9 & 10 (9:00 AM - 11:30 AM), Class 11 & 12 / JEE / NEET (9:00 AM - 12:00 PM). Attendance is mandatory.',
    date: '2026-07-08',
    category: 'Important'
  },
  {
    id: 'not2',
    title: 'New Study Material Distribution',
    content: 'Term-1 printed booklets and formula sheets for Class 10 & 12 are available at the reception desk. Students can collect them by showing their ID Cards during recess hours.',
    date: '2026-07-06',
    category: 'General'
  },
  {
    id: 'not3',
    title: 'Parent-Teacher Meeting (PTM) Scheduled',
    content: 'Our monthly Parent-Teacher Meeting will be held on Saturday, July 18, from 4:00 PM to 7:00 PM. Parents of Class 9, 10, 11, and 12 are requested to visit the coaching centre to discuss the latest test performances, attendance records, and conceptual growth of their wards.',
    date: '2026-07-05',
    category: 'General'
  },
  {
    id: 'not4',
    title: 'Admissions Open for Crash Course 2026',
    content: 'We are starting a fresh fast-track Target Revision Batch for Board target & Competitive exam aspirants from July 20. Register online through our admission module to secure your seat. Early-bird discount of 15% is available till July 15.',
    date: '2026-07-02',
    category: 'Academic'
  }
];

export const INITIAL_EXAMS: ExamSchedule[] = [
  {
    id: 'ex1',
    examName: 'Monthly Unit Test - II',
    classLevel: 'Class 10',
    subject: 'Mathematics',
    date: '2026-07-15',
    time: '04:30 PM - 06:00 PM',
    syllabus: 'Chapter 3 (Pair of Linear Equations in Two Variables) & Chapter 4 (Quadratic Equations)'
  },
  {
    id: 'ex2',
    examName: 'Monthly Unit Test - II',
    classLevel: 'Class 10',
    subject: 'Science (Chemistry & Biology)',
    date: '2026-07-16',
    time: '04:30 PM - 06:00 PM',
    syllabus: 'Chemical Reactions & Equations, Acids, Bases & Salts; Life Processes (Respiration & Circulation)'
  },
  {
    id: 'ex3',
    examName: 'JEE Main Simulator Test #4',
    classLevel: 'Class 12 / JEE',
    subject: 'Physics, Chemistry & Math',
    date: '2026-07-19',
    time: '09:00 AM - 12:00 PM',
    syllabus: 'Electrostatics, Current Electricity, Solutions, Haloalkanes, Matrices, Determinants, Continuity & Differentiability'
  },
  {
    id: 'ex4',
    examName: 'NEET Mock Practice Test #6',
    classLevel: 'Class 11 / NEET',
    subject: 'Physics, Chemistry & Biology',
    date: '2026-07-19',
    time: '09:00 AM - 12:20 PM',
    syllabus: 'Kinematics, Laws of Motion, Mole Concept, Periodic Classification, Cell - Unit of Life, Plant Kingdom'
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Rohit Sharma',
    rollNo: 'GYAN101',
    classLevel: 'Class 10',
    phone: '9876543210',
    attendancePercentage: 92.5,
    feeStatus: 'Paid',
    feeDueAmount: 0
  },
  {
    id: 's2',
    name: 'Anjali Kumari',
    rollNo: 'GYAN102',
    classLevel: 'Class 10',
    phone: '8765432109',
    attendancePercentage: 88.0,
    feeStatus: 'Pending',
    feeDueAmount: 2500
  },
  {
    id: 's3',
    name: 'Priyesh Ranjan',
    rollNo: 'GYAN103',
    classLevel: 'Class 12',
    phone: '7654321098',
    attendancePercentage: 95.2,
    feeStatus: 'Paid',
    feeDueAmount: 0
  },
  {
    id: 's4',
    name: 'Aishwarya Singh',
    rollNo: 'GYAN104',
    classLevel: 'Class 11',
    phone: '6543210987',
    attendancePercentage: 74.0,
    feeStatus: 'Unpaid',
    feeDueAmount: 5000
  },
  {
    id: 's5',
    name: 'Manish Verma',
    rollNo: 'GYAN105',
    classLevel: 'Class 12',
    phone: '9988776655',
    attendancePercentage: 85.6,
    feeStatus: 'Paid',
    feeDueAmount: 0
  }
];

export const INITIAL_RESULTS: TestResult[] = [
  {
    id: 'r1',
    studentRoll: 'GYAN101',
    studentName: 'Rohit Sharma',
    classLevel: 'Class 10',
    examName: 'Unit Test - I',
    subject: 'Mathematics',
    marksObtained: 48,
    totalMarks: 50,
    rank: 1
  },
  {
    id: 'r2',
    studentRoll: 'GYAN102',
    studentName: 'Anjali Kumari',
    classLevel: 'Class 10',
    examName: 'Unit Test - I',
    subject: 'Mathematics',
    marksObtained: 42,
    totalMarks: 50,
    rank: 3
  },
  {
    id: 'r3',
    studentRoll: 'GYAN101',
    studentName: 'Rohit Sharma',
    classLevel: 'Class 10',
    examName: 'Unit Test - I',
    subject: 'Science',
    marksObtained: 45,
    totalMarks: 50,
    rank: 2
  },
  {
    id: 'r4',
    studentRoll: 'GYAN103',
    studentName: 'Priyesh Ranjan',
    classLevel: 'Class 12',
    examName: 'JEE Prep Test #1',
    subject: 'Physics',
    marksObtained: 88,
    totalMarks: 100,
    rank: 1
  },
  {
    id: 'r5',
    studentRoll: 'GYAN104',
    studentName: 'Aishwarya Singh',
    classLevel: 'Class 11',
    examName: 'Foundation Test',
    subject: 'Chemistry',
    marksObtained: 32,
    totalMarks: 50,
    rank: 4
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  // Attendance history for Class 10 (s1 and s2)
  { id: 'at1', studentId: 's1', studentName: 'Rohit Sharma', rollNo: 'GYAN101', date: '2026-07-09', status: 'Present' },
  { id: 'at2', studentId: 's2', studentName: 'Anjali Kumari', rollNo: 'GYAN102', date: '2026-07-09', status: 'Present' },
  { id: 'at3', studentId: 's1', studentName: 'Rohit Sharma', rollNo: 'GYAN101', date: '2026-07-08', status: 'Present' },
  { id: 'at4', studentId: 's2', studentName: 'Anjali Kumari', rollNo: 'GYAN102', date: '2026-07-08', status: 'Absent' },
  { id: 'at5', studentId: 's1', studentName: 'Rohit Sharma', rollNo: 'GYAN101', date: '2026-07-07', status: 'Present' },
  { id: 'at6', studentId: 's2', studentName: 'Anjali Kumari', rollNo: 'GYAN102', date: '2026-07-07', status: 'Present' },
  { id: 'at7', studentId: 's3', studentName: 'Priyesh Ranjan', rollNo: 'GYAN103', date: '2026-07-09', status: 'Present' },
  { id: 'at8', studentId: 's4', studentName: 'Aishwarya Singh', rollNo: 'GYAN104', date: '2026-07-09', status: 'Absent' },
  { id: 'at9', studentId: 's5', studentName: 'Manish Verma', rollNo: 'GYAN105', date: '2026-07-09', status: 'Present' }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal1',
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&auto=format&fit=crop&q=60',
    title: 'Coaching Classroom Session',
    category: 'Classroom'
  },
  {
    id: 'gal2',
    url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60',
    title: 'Computer Lab Target JEE Prep',
    category: 'Events'
  },
  {
    id: 'gal3',
    url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&auto=format&fit=crop&q=60',
    title: 'Congratulations Toppers 2025!',
    category: 'Toppers'
  },
  {
    id: 'gal4',
    url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=500&auto=format&fit=crop&q=60',
    title: 'Inauguration Ceremony & Welcome Board',
    category: 'Inauguration'
  },
  {
    id: 'gal5',
    url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=60',
    title: 'Student Guidance & Career Workshop',
    category: 'Events'
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Where is Gyan Vistar Coaching Centre located?',
    answer: 'We are situated in the central market hub of the city, easily accessible via public transport. You can click on the Google Maps button in our Contact section to get the exact location and driving directions.',
    category: 'General'
  },
  {
    id: 'faq2',
    question: 'How do I check my monthly Attendance and Fee Status?',
    answer: 'Simply enter your Roll Number (e.g., GYAN101) on the Home Dashboard under the student profile search. Your personalized attendance sheet, pending fees, and customized test results will load dynamically.',
    category: 'General'
  },
  {
    id: 'faq3',
    question: 'What classes and subjects are covered here?',
    answer: 'We offer extensive coaching for Class 9 and 10 (all main subjects) and Classes 11 and 12 (Science stream: Physics, Chemistry, Mathematics, Biology). We also provide specialized batches for JEE (Mains & Advanced) and NEET preparation.',
    category: 'Classes'
  },
  {
    id: 'faq4',
    question: 'Is there any transport/hostel facility available?',
    answer: 'While we do not run a dedicated hostel, we assist outstation students in finding certified PGs and safe student hosteling facilities nearby. We also offer standard van-route coordination for some areas.',
    category: 'Admission'
  },
  {
    id: 'faq5',
    question: 'Can I submit the Admission Form online?',
    answer: 'Yes! You can fill out the complete "Admission Form" or "Student Registration Form" directly in this app under the Forms section. Once you click submit, our admission counselor will contact you within 24 hours.',
    category: 'Admission'
  }
];

// LocalStorage helpers to allow mutations
export function loadFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(`gyan_vistar_${key}`);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading key ${key} from localStorage`, error);
    return defaultValue;
  }
}

export function saveToLocalStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`gyan_vistar_${key}`, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving key ${key} to localStorage`, error);
  }
}
