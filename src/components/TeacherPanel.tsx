import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Trash2, Calendar, FileText, CheckCircle, XCircle, AlertCircle, 
  Users, BookOpen, Clock, Bell, Award, Search, UserCheck, 
  HelpCircle, Eye, EyeOff, LogOut, Lock, ArrowLeft, Send, Check, UserPlus, CreditCard
} from 'lucide-react';
import { 
  Note, Homework, Notice, ExamSchedule, TestResult, Student, 
  AttendanceRecord, RegistrationSubmission, AdmissionSubmission 
} from '../types';
import { loadFromLocalStorage, saveToLocalStorage } from '../mockData';

interface TeacherPanelProps {
  onBack: () => void;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  homeworks: Homework[];
  setHomeworks: React.Dispatch<React.SetStateAction<Homework[]>>;
  notices: Notice[];
  setNotices: React.Dispatch<React.SetStateAction<Notice[]>>;
  results: TestResult[];
  setResults: React.Dispatch<React.SetStateAction<TestResult[]>>;
  attendanceRecords: AttendanceRecord[];
  setAttendanceRecords: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
  registrations: RegistrationSubmission[];
  setRegistrations: React.Dispatch<React.SetStateAction<RegistrationSubmission[]>>;
  admissions: AdmissionSubmission[];
  setAdmissions: React.Dispatch<React.SetStateAction<AdmissionSubmission[]>>;
}

export const TeacherPanel: React.FC<TeacherPanelProps> = ({
  onBack,
  students,
  setStudents,
  notes,
  setNotes,
  homeworks,
  setHomeworks,
  notices,
  setNotices,
  results,
  setResults,
  attendanceRecords,
  setAttendanceRecords,
  registrations,
  setRegistrations,
  admissions,
  setAdmissions,
}) => {
  // Authentication state for Teacher
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [authError, setAuthError] = useState('');

  // Tab State
  // 'dashboard' | 'notes' | 'homework' | 'notices' | 'results' | 'attendance' | 'students' | 'applications'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'notes' | 'homework' | 'notices' | 'results' | 'attendance' | 'students' | 'applications'>('dashboard');

  // Attendance Class selection
  const [attendanceClass, setAttendanceClass] = useState('Class 10');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  // Form states
  const [noteForm, setNoteForm] = useState({ title: '', subject: 'Physics', classLevel: 'Class 10', size: '1.5 MB' });
  const [hwForm, setHwForm] = useState({ title: '', subject: 'Physics', classLevel: 'Class 10', description: '', dueDate: '' });
  const [noticeForm, setNoticeForm] = useState({ title: '', content: '', category: 'Important' as Notice['category'] });
  const [resultForm, setResultForm] = useState({ studentRoll: '', examName: 'Unit Test - II', subject: 'Mathematics', marksObtained: '', totalMarks: '50' });
  const [studentForm, setStudentForm] = useState({ name: '', rollNo: '', classLevel: 'Class 10', phone: '', attendancePercentage: '100', feeStatus: 'Paid' as Student['feeStatus'], feeDueAmount: '0' });

  // Search/Filter states
  const [studentSearch, setStudentSearch] = useState('');
  const [resultSearch, setResultSearch] = useState('');

  // Status feedback messages
  const [feedback, setFeedback] = useState({ text: '', type: 'success' as 'success' | 'error' });

  useEffect(() => {
    // Check if teacher is already authenticated in session
    const authSession = sessionStorage.getItem('gyan_vistar_teacher_auth');
    if (authSession === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === 'TEACHER2') {
      setIsAuthenticated(true);
      setAuthError('');
      sessionStorage.setItem('gyan_vistar_teacher_auth', 'true');
    } else {
      setAuthError('Invalid PIN! Hint: Use TEACHER2');
      setPin('');
    }
  };

  const showFeedback = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedback({ text, type });
    setTimeout(() => setFeedback({ text: '', type: 'success' }), 3000);
  };

  // Add Note
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteForm.title) return showFeedback('Please fill in Note Title', 'error');
    
    const newNote: Note = {
      id: `n_${Date.now()}`,
      title: noteForm.title,
      subject: noteForm.subject,
      classLevel: noteForm.classLevel,
      pdfUrl: `#pdf-mock-${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0],
      size: noteForm.size
    };

    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    saveToLocalStorage('notes', updatedNotes);
    setNoteForm({ title: '', subject: 'Physics', classLevel: 'Class 10', size: '1.5 MB' });
    showFeedback('Daily Note uploaded successfully!');
  };

  const handleDeleteNote = (id: string) => {
    const updatedNotes = notes.filter(n => n.id !== id);
    setNotes(updatedNotes);
    saveToLocalStorage('notes', updatedNotes);
    showFeedback('Note deleted successfully!');
  };

  // Add Homework
  const handleAddHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hwForm.title || !hwForm.description || !hwForm.dueDate) {
      return showFeedback('Please complete all homework fields', 'error');
    }

    const newHw: Homework = {
      id: `hw_${Date.now()}`,
      title: hwForm.title,
      subject: hwForm.subject,
      classLevel: hwForm.classLevel,
      description: hwForm.description,
      dueDate: hwForm.dueDate,
      assignedDate: new Date().toISOString().split('T')[0]
    };

    const updatedHw = [newHw, ...homeworks];
    setHomeworks(updatedHw);
    saveToLocalStorage('homework', updatedHw);
    setHwForm({ title: '', subject: 'Physics', classLevel: 'Class 10', description: '', dueDate: '' });
    showFeedback('Homework assigned successfully!');
  };

  const handleDeleteHomework = (id: string) => {
    const updatedHw = homeworks.filter(h => h.id !== id);
    setHomeworks(updatedHw);
    saveToLocalStorage('homework', updatedHw);
    showFeedback('Homework deleted successfully!');
  };

  // Add Notice
  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeForm.title || !noticeForm.content) {
      return showFeedback('Please fill out notice title and content', 'error');
    }

    const newNotice: Notice = {
      id: `not_${Date.now()}`,
      title: noticeForm.title,
      content: noticeForm.content,
      date: new Date().toISOString().split('T')[0],
      category: noticeForm.category
    };

    const updatedNotices = [newNotice, ...notices];
    setNotices(updatedNotices);
    saveToLocalStorage('notices', updatedNotices);
    setNoticeForm({ title: '', content: '', category: 'Important' });
    showFeedback('Notice published to announcement board!');
  };

  const handleDeleteNotice = (id: string) => {
    const updated = notices.filter(n => n.id !== id);
    setNotices(updated);
    saveToLocalStorage('notices', updated);
    showFeedback('Notice deleted successfully!');
  };

  // Add Test Result
  const handleAddResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resultForm.studentRoll || !resultForm.marksObtained) {
      return showFeedback('Please specify Roll Number and Marks Obtained', 'error');
    }

    const matchedStudent = students.find(s => s.rollNo.toUpperCase() === resultForm.studentRoll.toUpperCase().trim());
    if (!matchedStudent) {
      return showFeedback('Student with this Roll Number does not exist!', 'error');
    }

    // Dynamic Rank calculation based on marks (simplified)
    const subjectResults = results.filter(r => r.subject === resultForm.subject && r.examName === resultForm.examName);
    const marksList = [...subjectResults.map(r => r.marksObtained), Number(resultForm.marksObtained)].sort((a,b) => b-a);
    const calculatedRank = marksList.indexOf(Number(resultForm.marksObtained)) + 1;

    const newResult: TestResult = {
      id: `res_${Date.now()}`,
      studentRoll: matchedStudent.rollNo,
      studentName: matchedStudent.name,
      classLevel: matchedStudent.classLevel,
      examName: resultForm.examName,
      subject: resultForm.subject,
      marksObtained: Number(resultForm.marksObtained),
      totalMarks: Number(resultForm.totalMarks),
      rank: calculatedRank
    };

    const updated = [newResult, ...results];
    setResults(updated);
    saveToLocalStorage('results', updated);
    setResultForm({ studentRoll: '', examName: 'Unit Test - II', subject: 'Mathematics', marksObtained: '', totalMarks: '50' });
    showFeedback(`Result posted for ${matchedStudent.name}! Rank: ${calculatedRank}`);
  };

  const handleDeleteResult = (id: string) => {
    const updated = results.filter(r => r.id !== id);
    setResults(updated);
    saveToLocalStorage('results', updated);
    showFeedback('Result record deleted!');
  };

  // Attendance management
  // Get active student attendance list for class and date
  const [activeAttendanceList, setActiveAttendanceList] = useState<{ studentId: string, name: string, rollNo: string, status: 'Present' | 'Absent' | 'Late' }[]>([]);

  useEffect(() => {
    if (!isAuthenticated) return;
    
    // Get students in selected class
    const classStudents = students.filter(s => s.classLevel === attendanceClass);
    
    // Map status from existing records if any, default to 'Present'
    const list = classStudents.map(student => {
      const record = attendanceRecords.find(r => r.studentId === student.id && r.date === attendanceDate);
      return {
        studentId: student.id,
        name: student.name,
        rollNo: student.rollNo,
        status: (record ? record.status : 'Present') as 'Present' | 'Absent' | 'Late'
      };
    });
    
    setActiveAttendanceList(list);
  }, [attendanceClass, attendanceDate, students, attendanceRecords, isAuthenticated]);

  const handleMarkAttendance = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    setActiveAttendanceList(prev => prev.map(item => item.studentId === studentId ? { ...item, status } : item));
  };

  const handleSaveAttendance = () => {
    let updatedRecords = [...attendanceRecords];

    activeAttendanceList.forEach(item => {
      // Find index of existing record for student on this date
      const idx = updatedRecords.findIndex(r => r.studentId === item.studentId && r.date === attendanceDate);

      const newRecord: AttendanceRecord = {
        id: idx >= 0 ? updatedRecords[idx].id : `at_${Date.now()}_${item.studentId}`,
        studentId: item.studentId,
        studentName: item.name,
        rollNo: item.rollNo,
        date: attendanceDate,
        status: item.status
      };

      if (idx >= 0) {
        updatedRecords[idx] = newRecord;
      } else {
        updatedRecords.push(newRecord);
      }
    });

    setAttendanceRecords(updatedRecords);
    saveToLocalStorage('attendance', updatedRecords);

    // Recalculate student attendance percentage dynamically
    const updatedStudents = students.map(student => {
      const studentRecords = updatedRecords.filter(r => r.studentId === student.id);
      if (studentRecords.length === 0) return student;

      const presentCount = studentRecords.filter(r => r.status === 'Present' || r.status === 'Late').length;
      const percentage = Math.round((presentCount / studentRecords.length) * 100 * 10) / 10;
      
      return { ...student, attendancePercentage: percentage };
    });

    setStudents(updatedStudents);
    saveToLocalStorage('students', updatedStudents);

    showFeedback(`Attendance saved for ${attendanceClass} on ${attendanceDate}!`);
  };

  // Manage Students
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentForm.name || !studentForm.rollNo || !studentForm.phone) {
      return showFeedback('Please fill out Name, Roll No, and Phone Number', 'error');
    }

    const rollExists = students.some(s => s.rollNo.toUpperCase() === studentForm.rollNo.toUpperCase().trim());
    if (rollExists) {
      return showFeedback('Student with this Roll Number already exists!', 'error');
    }

    const newStudent: Student = {
      id: `s_${Date.now()}`,
      name: studentForm.name,
      rollNo: studentForm.rollNo.toUpperCase().trim(),
      classLevel: studentForm.classLevel,
      phone: studentForm.phone,
      attendancePercentage: Number(studentForm.attendancePercentage) || 100,
      feeStatus: studentForm.feeStatus,
      feeDueAmount: Number(studentForm.feeDueAmount) || 0,
      registrationDate: new Date().toISOString().split('T')[0]
    };

    const updated = [...students, newStudent];
    setStudents(updated);
    saveToLocalStorage('students', updated);
    
    setStudentForm({ name: '', rollNo: '', classLevel: 'Class 10', phone: '', attendancePercentage: '100', feeStatus: 'Paid', feeDueAmount: '0' });
    showFeedback(`Student profile created for ${newStudent.name}!`);
  };

  const handleDeleteStudent = (id: string) => {
    const updated = students.filter(s => s.id !== id);
    setStudents(updated);
    saveToLocalStorage('students', updated);
    showFeedback('Student profile permanently deleted.');
  };

  // Review Submissions
  const handleApproveForm = (id: string, type: 'reg' | 'adm') => {
    if (type === 'reg') {
      const updated = registrations.map(r => r.id === id ? { ...r, status: 'Approved' as const } : r);
      setRegistrations(updated);
      saveToLocalStorage('registrations', updated);
      
      // Auto-add student to active dashboard!
      const submission = registrations.find(r => r.id === id);
      if (submission) {
        const rollSuffix = Math.floor(100 + Math.random() * 900);
        const newStudent: Student = {
          id: `s_${Date.now()}`,
          name: submission.studentName,
          rollNo: `GYAN${rollSuffix}`,
          classLevel: submission.classLevel,
          phone: submission.phone,
          attendancePercentage: 100,
          feeStatus: 'Pending',
          feeDueAmount: 3000,
          registrationDate: new Date().toISOString().split('T')[0]
        };
        const updatedStudents = [...students, newStudent];
        setStudents(updatedStudents);
        saveToLocalStorage('students', updatedStudents);
        showFeedback(`Submission approved! Generated Roll: ${newStudent.rollNo}`);
      }
    } else {
      const updated = admissions.map(a => a.id === id ? { ...a, status: 'Approved' as const } : a);
      setAdmissions(updated);
      saveToLocalStorage('admissions', updated);
      
      const submission = admissions.find(a => a.id === id);
      if (submission) {
        const rollSuffix = Math.floor(100 + Math.random() * 900);
        const newStudent: Student = {
          id: `s_${Date.now()}`,
          name: submission.studentName,
          rollNo: `GYAN${rollSuffix}`,
          classLevel: submission.classLevel,
          phone: submission.phone,
          attendancePercentage: 100,
          feeStatus: 'Pending',
          feeDueAmount: 5000,
          registrationDate: new Date().toISOString().split('T')[0]
        };
        const updatedStudents = [...students, newStudent];
        setStudents(updatedStudents);
        saveToLocalStorage('students', updatedStudents);
        showFeedback(`Admission finalized! Generated Roll: ${newStudent.rollNo}`);
      }
    }
  };

  const handleRejectForm = (id: string, type: 'reg' | 'adm') => {
    if (type === 'reg') {
      const updated = registrations.map(r => r.id === id ? { ...r, status: 'Rejected' as const } : r);
      setRegistrations(updated);
      saveToLocalStorage('registrations', updated);
    } else {
      const updated = admissions.map(a => a.id === id ? { ...a, status: 'Rejected' as const } : a);
      setAdmissions(updated);
      saveToLocalStorage('admissions', updated);
    }
    showFeedback('Submission marked as Rejected.', 'error');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('gyan_vistar_teacher_auth');
    setIsAuthenticated(false);
  };

  // If teacher is NOT authenticated, display custom lock keypad
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 to-blue-500" />
          
          <button 
            onClick={onBack}
            className="flex items-center space-x-1 text-xs text-slate-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={14} />
            <span>Student Dashboard</span>
          </button>

          <div className="text-center mb-6">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-3 border border-orange-500/20">
              <Lock size={20} />
            </div>
            <h2 className="text-xl font-bold font-sans text-slate-100">Teacher Panel Access</h2>
            <p className="text-xs text-slate-400 mt-1">Please authenticate with your Admin PIN</p>
          </div>

          <form onSubmit={handleTeacherLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                Teacher PIN
              </label>
              <div className="relative">
                <input
                  id="teacher-pin-input"
                  type={showPin ? 'text' : 'password'}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 rounded-2xl py-3 px-4 text-center text-lg font-mono tracking-widest text-orange-400 placeholder-slate-800 outline-none"
                  autoFocus
                />
                <button
                  id="toggle-teacher-pin"
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-slate-300"
                >
                  {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {authError && (
              <p className="text-xs text-red-400 font-medium flex items-center justify-center space-x-1 bg-red-950/30 border border-red-900/30 rounded-xl p-2.5">
                <AlertCircle size={14} className="shrink-0" />
                <span>{authError}</span>
              </p>
            )}

            <button
              id="submit-teacher-login"
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-bold rounded-2xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg shadow-orange-950/25"
            >
              <span>ACCESS ADMIN DASHBOARD</span>
              <Check size={16} />
            </button>
          </form>

          {/* Quick instructions for review */}
          <div className="mt-4 border-t border-slate-800/80 pt-3 text-center">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Demo Access PIN</span>
            <button 
              id="quick-fill-teacher-pin"
              type="button"
              onClick={() => setPin('TEACHER2')} 
              className="block mx-auto mt-1 text-xs text-orange-400 hover:underline font-mono"
            >
              Auto-Fill: <span className="font-bold underline">TEACHER2</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Filtered Student List for Search
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(studentSearch.toLowerCase()) ||
    student.classLevel.toLowerCase().includes(studentSearch.toLowerCase())
  );

  // Filtered results
  const filteredResults = results.filter(res => 
    res.studentName.toLowerCase().includes(resultSearch.toLowerCase()) ||
    res.studentRoll.toLowerCase().includes(resultSearch.toLowerCase()) ||
    res.subject.toLowerCase().includes(resultSearch.toLowerCase()) ||
    res.examName.toLowerCase().includes(resultSearch.toLowerCase())
  );

  const pendingRegs = registrations.filter(r => r.status === 'Pending').length;
  const pendingAdms = admissions.filter(a => a.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar for navigation */}
      <aside className="w-full md:w-64 bg-slate-950 border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-800/80 flex items-center space-x-3 bg-slate-950">
          <div className="w-9 h-9 rounded-xl bg-orange-500/15 flex items-center justify-center text-orange-400 border border-orange-500/20">
            <UserCheck size={18} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-100">Teacher Panel</h3>
            <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">Gyan Vistar Admin</p>
          </div>
        </div>

        {/* Sidebar Nav links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {[
            { id: 'dashboard', label: 'Admin Dashboard', icon: <Users size={16} /> },
            { id: 'notes', label: 'Upload Daily Notes', icon: <FileText size={16} /> },
            { id: 'homework', label: 'Assign Homework', icon: <BookOpen size={16} /> },
            { id: 'notices', label: 'Notice Board', icon: <Bell size={16} /> },
            { id: 'results', label: 'Post Test Results', icon: <Award size={16} /> },
            { id: 'attendance', label: 'Daily Attendance', icon: <Calendar size={16} /> },
            { id: 'students', label: 'Manage Students', icon: <Users size={16} /> },
            { id: 'applications', label: 'Online Applications', icon: <UserPlus size={16} />, badge: pendingRegs + pendingAdms }
          ].map(tab => (
            <button
              id={`nav-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center space-x-3">
                {tab.icon}
                <span>{tab.label}</span>
              </div>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-4 text-center">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom panel shortcuts */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950 space-y-2">
          <button
            id="back-to-student-side"
            onClick={onBack}
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl transition-all border border-slate-800 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Student Dashboard</span>
          </button>
          <button
            id="teacher-logout"
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 text-xs bg-red-950/20 hover:bg-red-950/40 text-red-400 rounded-xl transition-all border border-red-900/30 cursor-pointer"
          >
            <LogOut size={14} />
            <span>Logout Admin</span>
          </button>
        </div>
      </aside>

      {/* Main content viewport */}
      <main className="flex-1 p-6 overflow-y-auto">
        
        {/* Dynamic Status Notification banner */}
        <AnimatePresence>
          {feedback.text && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-4 right-4 z-50 flex items-center space-x-3 border px-4 py-3.5 rounded-2xl shadow-xl backdrop-blur-md max-w-sm ${
                feedback.type === 'success'
                  ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300'
                  : 'bg-red-950/90 border-red-500/30 text-red-300'
              }`}
            >
              {feedback.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              <span className="text-xs font-semibold leading-relaxed">{feedback.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TAB VIEWS */}
        
        {/* VIEW 1: DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black tracking-tight text-white">Coaching Management</h1>
                <p className="text-sm text-slate-400">Real-time portal for student performance and academic logs.</p>
              </div>
              <div className="flex items-center space-x-2.5 text-xs text-slate-400 font-mono bg-slate-950 border border-slate-800 py-2 px-3.5 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>SERVER: DIRECT PERSISTENCE ONLINE</span>
              </div>
            </div>

            {/* Core Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Enrolled Students', count: students.length, color: 'border-blue-500/30 text-blue-400 bg-blue-500/5', desc: 'Active profiles' },
                { label: 'Daily Notes Uploaded', count: notes.length, color: 'border-orange-500/30 text-orange-400 bg-orange-500/5', desc: 'PDF references' },
                { label: 'Active Notices', count: notices.length, color: 'border-purple-500/30 text-purple-400 bg-purple-500/5', desc: 'Board alerts' },
                { label: 'Exam Result Logs', count: results.length, color: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5', desc: 'Mark-sheets stored' }
              ].map((stat, i) => (
                <div key={i} className={`border rounded-2xl p-4 flex flex-col justify-between ${stat.color}`}>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                  <div className="my-2.5">
                    <span className="text-3xl font-black text-white">{stat.count}</span>
                  </div>
                  <span className="text-[10px] text-slate-500">{stat.desc}</span>
                </div>
              ))}
            </div>

            {/* Lower panel layout: Pending Approvals & Quick Attendance link */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Box 1: Admission applications waiting */}
              <div className="bg-slate-950/50 border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                  <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                    <UserPlus size={16} className="text-orange-400" />
                    <span>Pending Admission Enquiries</span>
                  </h3>
                  <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {pendingRegs + pendingAdms} Actionable
                  </span>
                </div>

                <div className="space-y-3">
                  {registrations.filter(r => r.status === 'Pending').slice(0, 2).map(r => (
                    <div key={r.id} className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800/60 text-xs">
                      <div>
                        <p className="font-bold text-slate-200">{r.studentName}</p>
                        <p className="text-[10px] text-slate-500">{r.classLevel} • Reg Form</p>
                      </div>
                      <button 
                        onClick={() => setActiveTab('applications')}
                        className="text-xs font-semibold text-orange-400 hover:underline"
                      >
                        Review
                      </button>
                    </div>
                  ))}

                  {admissions.filter(a => a.status === 'Pending').slice(0, 2).map(a => (
                    <div key={a.id} className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800/60 text-xs">
                      <div>
                        <p className="font-bold text-slate-200">{a.studentName}</p>
                        <p className="text-[10px] text-slate-500">{a.classLevel} • Admission Form</p>
                      </div>
                      <button 
                        onClick={() => setActiveTab('applications')}
                        className="text-xs font-semibold text-orange-400 hover:underline"
                      >
                        Review
                      </button>
                    </div>
                  ))}

                  {pendingRegs === 0 && pendingAdms === 0 && (
                    <p className="text-xs text-slate-500 py-4 text-center">No new registration or admission forms pending review.</p>
                  )}
                </div>
              </div>

              {/* Box 2: Quick Links */}
              <div className="bg-slate-950/50 border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <h3 className="font-bold text-sm text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                  <UserCheck size={16} className="text-blue-400" />
                  <span>Quick-Start Tasks</span>
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  <button 
                    onClick={() => { setActiveTab('attendance'); setAttendanceClass('Class 10'); }}
                    className="w-full text-left p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs flex justify-between items-center group cursor-pointer"
                  >
                    <span>Mark Daily Attendance for Class 10</span>
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                  <button 
                    onClick={() => { setActiveTab('attendance'); setAttendanceClass('Class 12'); }}
                    className="w-full text-left p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs flex justify-between items-center group cursor-pointer"
                  >
                    <span>Mark Daily Attendance for Class 12</span>
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('notes')}
                    className="w-full text-left p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs flex justify-between items-center group cursor-pointer"
                  >
                    <span>Upload new physics notes</span>
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: UPLOAD NOTES */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-white">Upload Daily Study Notes (PDF)</h1>
              <p className="text-xs text-slate-400 mt-1">Uploaded PDF mockups are accessible directly on the Student dashboard.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Form panel */}
              <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4 h-fit">
                <h3 className="font-bold text-sm text-white pb-2 border-b border-slate-800">New Note Upload</h3>
                <form onSubmit={handleAddNote} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Note Title</label>
                    <input
                      id="note-title-input"
                      type="text"
                      value={noteForm.title}
                      onChange={e => setNoteForm({...noteForm, title: e.target.value})}
                      placeholder="e.g., Optics & Light Theory Notes"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Subject</label>
                    <select
                      id="note-subject-select"
                      value={noteForm.subject}
                      onChange={e => setNoteForm({...noteForm, subject: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500"
                    >
                      {['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Social Science'].map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Target Class/Batch</label>
                    <select
                      id="note-class-select"
                      value={noteForm.classLevel}
                      onChange={e => setNoteForm({...noteForm, classLevel: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500"
                    >
                      {['Class 9', 'Class 10', 'Class 11', 'Class 12', 'JEE Batch', 'NEET Batch'].map(cl => (
                        <option key={cl} value={cl}>{cl}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">PDF File Size Tag</label>
                    <input
                      id="note-size-input"
                      type="text"
                      value={noteForm.size}
                      onChange={e => setNoteForm({...noteForm, size: e.target.value})}
                      placeholder="e.g., 1.5 MB"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500"
                    />
                  </div>
                  <button
                    id="submit-note-upload"
                    type="submit"
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer shadow-lg shadow-orange-950/15"
                  >
                    <Plus size={14} />
                    <span>Upload Notes</span>
                  </button>
                </form>
              </div>

              {/* List panel */}
              <div className="md:col-span-2 bg-slate-950/30 border border-slate-800/80 rounded-2xl p-5">
                <h3 className="font-bold text-sm text-white mb-4">Uploaded Notes Index</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-medium">
                        <th className="pb-2.5">Title</th>
                        <th className="pb-2.5">Subject</th>
                        <th className="pb-2.5">Target</th>
                        <th className="pb-2.5">Date</th>
                        <th className="pb-2.5">Size</th>
                        <th className="pb-2.5 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {notes.map(note => (
                        <tr key={note.id} className="hover:bg-slate-900/40 text-slate-300">
                          <td className="py-3 pr-2 font-bold text-slate-200">{note.title}</td>
                          <td className="py-3"><span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full text-[10px]">{note.subject}</span></td>
                          <td className="py-3 font-semibold text-orange-400">{note.classLevel}</td>
                          <td className="py-3 text-slate-400">{note.uploadDate}</td>
                          <td className="py-3 text-slate-400">{note.size}</td>
                          <td className="py-3 text-center">
                            <button
                              id={`delete-note-${note.id}`}
                              onClick={() => handleDeleteNote(note.id)}
                              className="text-red-400 hover:text-red-300 p-1 rounded-full hover:bg-red-500/10"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {notes.length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center text-slate-500 py-8">No notes uploaded yet.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: ASSIGN HOMEWORK */}
        {activeTab === 'homework' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-white">Assign Homework / Tasks</h1>
              <p className="text-xs text-slate-400 mt-1">Assign daily tasks or syllabus readings to specific academic batches.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Form */}
              <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4 h-fit">
                <h3 className="font-bold text-sm text-white pb-2 border-b border-slate-800">Assign Homework Task</h3>
                <form onSubmit={handleAddHomework} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Task / HW Title</label>
                    <input
                      id="hw-title-input"
                      type="text"
                      value={hwForm.title}
                      onChange={e => setHwForm({...hwForm, title: e.target.value})}
                      placeholder="e.g., NCERT Solved Exercise 2.4"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Subject</label>
                      <select
                        id="hw-subject-select"
                        value={hwForm.subject}
                        onChange={e => setHwForm({...hwForm, subject: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500"
                      >
                        {['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Social Science'].map(sub => (
                          <option key={sub} value={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Class Batch</label>
                      <select
                        id="hw-class-select"
                        value={hwForm.classLevel}
                        onChange={e => setHwForm({...hwForm, classLevel: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500"
                      >
                        {['Class 9', 'Class 10', 'Class 11', 'Class 12', 'JEE Batch', 'NEET Batch'].map(cl => (
                          <option key={cl} value={cl}>{cl}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Description / Details</label>
                    <textarea
                      id="hw-description-input"
                      rows={3}
                      value={hwForm.description}
                      onChange={e => setHwForm({...hwForm, description: e.target.value})}
                      placeholder="Provide precise details of the question numbers, files to download or submit..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500 font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Submission Due Date</label>
                    <input
                      id="hw-due-date-input"
                      type="date"
                      value={hwForm.dueDate}
                      onChange={e => setHwForm({...hwForm, dueDate: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none focus:border-orange-500 font-sans"
                    />
                  </div>
                  <button
                    id="submit-hw-assign"
                    type="submit"
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Assign Task</span>
                  </button>
                </form>
              </div>

              {/* List */}
              <div className="md:col-span-2 bg-slate-950/30 border border-slate-800/80 rounded-2xl p-5">
                <h3 className="font-bold text-sm text-white mb-4">Assigned Homework List</h3>
                <div className="space-y-4">
                  {homeworks.map(hw => (
                    <div key={hw.id} className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                            {hw.subject}
                          </span>
                          <span className="text-orange-400 font-semibold text-xs">{hw.classLevel}</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-100">{hw.title}</h4>
                        <p className="text-xs text-slate-400">{hw.description}</p>
                        <div className="flex space-x-4 pt-1.5 text-[10px] text-slate-500 font-mono">
                          <span>ASSIGNED: {hw.assignedDate}</span>
                          <span className="text-red-400 font-bold">DUE: {hw.dueDate}</span>
                        </div>
                      </div>
                      <button
                        id={`delete-hw-${hw.id}`}
                        onClick={() => handleDeleteHomework(hw.id)}
                        className="text-red-400 hover:text-red-300 p-1.5 rounded-full hover:bg-red-500/10 shrink-0 h-fit"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                  {homeworks.length === 0 && (
                    <p className="text-center text-slate-500 py-8 text-xs">No active homework assigned yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: NOTICE BOARD */}
        {activeTab === 'notices' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-white">Publish Circular Notice</h1>
              <p className="text-xs text-slate-400 mt-1">Publish notices that will display on the announcement board instantly.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Form */}
              <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4 h-fit">
                <h3 className="font-bold text-sm text-white pb-2 border-b border-slate-800">Publish Announcement</h3>
                <form onSubmit={handleAddNotice} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Notice Header</label>
                    <input
                      id="notice-title-input"
                      type="text"
                      value={noticeForm.title}
                      onChange={e => setNoticeForm({...noticeForm, title: e.target.value})}
                      placeholder="e.g., Festive Holiday or Mock Exam"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Category</label>
                    <select
                      id="notice-category-select"
                      value={noticeForm.category}
                      onChange={e => setNoticeForm({...noticeForm, category: e.target.value as any})}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                    >
                      {['Important', 'General', 'Academic', 'Exam'].map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Detailed Message / Content</label>
                    <textarea
                      id="notice-content-input"
                      rows={4}
                      value={noticeForm.content}
                      onChange={e => setNoticeForm({...noticeForm, content: e.target.value})}
                      placeholder="Type the announcement details clearly..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                    />
                  </div>
                  <button
                    id="submit-notice-publish"
                    type="submit"
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Publish Announcement</span>
                  </button>
                </form>
              </div>

              {/* List */}
              <div className="md:col-span-2 bg-slate-950/30 border border-slate-800/80 rounded-2xl p-5">
                <h3 className="font-bold text-sm text-white mb-4">Circular Notice board History</h3>
                <div className="space-y-3.5">
                  {notices.map(notice => (
                    <div key={notice.id} className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex justify-between gap-4">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                            notice.category === 'Important' 
                              ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                              : notice.category === 'Exam'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                              : 'bg-slate-800 text-slate-300'
                          }`}>
                            {notice.category}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">{notice.date}</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-200 mt-1.5">{notice.title}</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{notice.content}</p>
                      </div>
                      <button
                        id={`delete-notice-${notice.id}`}
                        onClick={() => handleDeleteNotice(notice.id)}
                        className="text-red-400 hover:text-red-300 p-1.5 rounded-full hover:bg-red-500/10 shrink-0 h-fit"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                  {notices.length === 0 && (
                    <p className="text-center text-slate-500 py-8 text-xs">No notifications posted yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 5: POST TEST RESULTS */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-white">Post Student Test Results</h1>
              <p className="text-xs text-slate-400 mt-1">Specify roll numbers and scores to feed customized report-cards dynamically.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Form */}
              <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4 h-fit">
                <h3 className="font-bold text-sm text-white pb-2 border-b border-slate-800">Post Result Score</h3>
                <form onSubmit={handleAddResult} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Student Roll Number</label>
                    <input
                      id="result-roll-input"
                      type="text"
                      value={resultForm.studentRoll}
                      onChange={e => setResultForm({...resultForm, studentRoll: e.target.value})}
                      placeholder="e.g., GYAN101"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none uppercase font-mono"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block">Valid rolls: GYAN101, GYAN102...</span>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Exam Name</label>
                    <select
                      id="result-exam-select"
                      value={resultForm.examName}
                      onChange={e => setResultForm({...resultForm, examName: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                    >
                      {['Unit Test - I', 'Unit Test - II', 'Monthly Term Test', 'JEE Mock Simulator', 'NEET Practice Test'].map(ex => (
                        <option key={ex} value={ex}>{ex}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Subject</label>
                    <select
                      id="result-subject-select"
                      value={resultForm.subject}
                      onChange={e => setResultForm({...resultForm, subject: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                    >
                      {['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Science'].map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Marks Obtained</label>
                      <input
                        id="result-marks-input"
                        type="number"
                        value={resultForm.marksObtained}
                        onChange={e => setResultForm({...resultForm, marksObtained: e.target.value})}
                        placeholder="e.g., 45"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Total Marks</label>
                      <input
                        id="result-total-input"
                        type="number"
                        value={resultForm.totalMarks}
                        onChange={e => setResultForm({...resultForm, totalMarks: e.target.value})}
                        placeholder="e.g., 50"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                      />
                    </div>
                  </div>
                  <button
                    id="submit-result-post"
                    type="submit"
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Post Score Sheet</span>
                  </button>
                </form>
              </div>

              {/* List */}
              <div className="md:col-span-2 bg-slate-950/30 border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="font-bold text-sm text-white">Result Logs</h3>
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      id="search-results-input"
                      type="text"
                      placeholder="Search Roll, Student, Subject..."
                      value={resultSearch}
                      onChange={e => setResultSearch(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 outline-none w-full sm:w-56 focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-medium">
                        <th className="pb-2">Roll</th>
                        <th className="pb-2">Name</th>
                        <th className="pb-2">Exam</th>
                        <th className="pb-2">Subject</th>
                        <th className="pb-2">Score</th>
                        <th className="pb-2 text-center">Rank</th>
                        <th className="pb-2 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {filteredResults.map(res => (
                        <tr key={res.id} className="hover:bg-slate-900/40 text-slate-300">
                          <td className="py-2.5 font-mono font-bold text-orange-400">{res.studentRoll}</td>
                          <td className="py-2.5 font-semibold text-slate-200">{res.studentName}</td>
                          <td className="py-2.5 text-slate-400">{res.examName}</td>
                          <td className="py-2.5">{res.subject}</td>
                          <td className="py-2.5 font-bold text-white">
                            {res.marksObtained} <span className="text-slate-500">/ {res.totalMarks}</span>
                          </td>
                          <td className="py-2.5 text-center"><span className="bg-emerald-950 text-emerald-400 border border-emerald-900/30 px-2 py-0.5 rounded text-[10px] font-bold">Rank {res.rank}</span></td>
                          <td className="py-2.5 text-center">
                            <button
                              id={`delete-result-${res.id}`}
                              onClick={() => handleDeleteResult(res.id)}
                              className="text-red-400 hover:text-red-300 p-1 rounded-full hover:bg-red-500/10"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredResults.length === 0 && (
                        <tr>
                          <td colSpan={7} className="text-center text-slate-500 py-6">No matching records found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 6: DAILY ATTENDANCE */}
        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-white">Mark Daily Attendance</h1>
              <p className="text-xs text-slate-400 mt-1">Select standard class, date and mark attendance. Percentages will adjust dynamically.</p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800 text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">Standard Class</label>
                    <select
                      id="attendance-class-select"
                      value={attendanceClass}
                      onChange={e => setAttendanceClass(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-slate-200 outline-none focus:border-orange-500"
                    >
                      {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map(cl => (
                        <option key={cl} value={cl}>{cl}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">Attendance Date</label>
                    <input
                      id="attendance-date-input"
                      type="date"
                      value={attendanceDate}
                      onChange={e => setAttendanceDate(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-slate-200 outline-none focus:border-orange-500 font-sans"
                    />
                  </div>
                </div>
                <button
                  id="save-attendance-record"
                  onClick={handleSaveAttendance}
                  className="px-4 py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer text-xs self-end"
                >
                  <CheckCircle size={15} />
                  <span>Save Attendance Register</span>
                </button>
              </div>

              {/* Student List Checklist */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-medium">
                      <th className="pb-2.5 pl-2">Roll Number</th>
                      <th className="pb-2.5">Student Name</th>
                      <th className="pb-2.5">Class Standard</th>
                      <th className="pb-2.5 text-center">Status Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {activeAttendanceList.map((item, index) => (
                      <tr key={item.studentId} className="hover:bg-slate-900/30 text-slate-300">
                        <td className="py-3 pl-2 font-mono font-bold text-orange-400">{item.rollNo}</td>
                        <td className="py-3 font-semibold text-slate-200">{item.name}</td>
                        <td className="py-3 text-slate-400">{attendanceClass}</td>
                        <td className="py-3">
                          <div className="flex items-center justify-center space-x-2">
                            {[
                              { label: 'Present', val: 'Present' as const, color: 'bg-emerald-500 text-white border-emerald-500', unSelected: 'bg-slate-900 text-slate-400 hover:text-emerald-400 border-slate-800' },
                              { label: 'Absent', val: 'Absent' as const, color: 'bg-red-500 text-white border-red-500', unSelected: 'bg-slate-900 text-slate-400 hover:text-red-400 border-slate-800' },
                              { label: 'Late', val: 'Late' as const, color: 'bg-orange-500 text-white border-orange-500', unSelected: 'bg-slate-900 text-slate-400 hover:text-orange-400 border-slate-800' }
                            ].map(statusBtn => (
                              <button
                                id={`mark-status-${item.studentId}-${statusBtn.val}`}
                                key={statusBtn.val}
                                type="button"
                                onClick={() => handleMarkAttendance(item.studentId, statusBtn.val)}
                                className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                                  item.status === statusBtn.val ? statusBtn.color : statusBtn.unSelected
                                }`}
                              >
                                {statusBtn.label}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {activeAttendanceList.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center text-slate-500 py-8">
                          No students enrolled in {attendanceClass} yet. Go to "Manage Students" tab to add them first.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 7: MANAGE STUDENTS */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-white">Manage Student Profiles</h1>
              <p className="text-xs text-slate-400 mt-1">Enroll new students, modify fees structures, and update phone profiles.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Form */}
              <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4 h-fit">
                <h3 className="font-bold text-sm text-white pb-2 border-b border-slate-800">Enroll New Student</h3>
                <form onSubmit={handleAddStudent} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1.5 font-medium">Full Name</label>
                    <input
                      id="student-name-input"
                      type="text"
                      value={studentForm.name}
                      onChange={e => setStudentForm({...studentForm, name: e.target.value})}
                      placeholder="e.g., Priyesh Ranjan"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Roll Number</label>
                      <input
                        id="student-roll-input"
                        type="text"
                        value={studentForm.rollNo}
                        onChange={e => setStudentForm({...studentForm, rollNo: e.target.value})}
                        placeholder="GYAN106"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none font-mono uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Class Level</label>
                      <select
                        id="student-class-select"
                        value={studentForm.classLevel}
                        onChange={e => setStudentForm({...studentForm, classLevel: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none font-sans"
                      >
                        {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map(cl => (
                          <option key={cl} value={cl}>{cl}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Phone</label>
                      <input
                        id="student-phone-input"
                        type="text"
                        value={studentForm.phone}
                        onChange={e => setStudentForm({...studentForm, phone: e.target.value})}
                        placeholder="9876543210"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Attendance %</label>
                      <input
                        id="student-attendance-input"
                        type="number"
                        value={studentForm.attendancePercentage}
                        onChange={e => setStudentForm({...studentForm, attendancePercentage: e.target.value})}
                        placeholder="100"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none font-mono"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Fee Status</label>
                      <select
                        id="student-feestatus-select"
                        value={studentForm.feeStatus}
                        onChange={e => setStudentForm({...studentForm, feeStatus: e.target.value as any})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none"
                      >
                        {['Paid', 'Unpaid', 'Pending'].map(fs => (
                          <option key={fs} value={fs}>{fs}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 font-medium">Due Fee Amount (₹)</label>
                      <input
                        id="student-dueamount-input"
                        type="number"
                        value={studentForm.feeDueAmount}
                        onChange={e => setStudentForm({...studentForm, feeDueAmount: e.target.value})}
                        placeholder="0"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-slate-200 outline-none font-mono"
                      />
                    </div>
                  </div>
                  <button
                    id="submit-student-enroll"
                    type="submit"
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Create Profile</span>
                  </button>
                </form>
              </div>

              {/* List */}
              <div className="lg:col-span-2 bg-slate-950/30 border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="font-bold text-sm text-white">Student Roster</h3>
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      id="search-students-input"
                      type="text"
                      placeholder="Search Roll, Name, Class..."
                      value={studentSearch}
                      onChange={e => setStudentSearch(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 outline-none w-full sm:w-56 focus:border-orange-500 font-sans"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-medium">
                        <th className="pb-2.5 pl-1">Roll</th>
                        <th className="pb-2.5">Name</th>
                        <th className="pb-2.5 font-sans">Class</th>
                        <th className="pb-2.5 text-center">Attendance</th>
                        <th className="pb-2.5 text-center">Fee Status</th>
                        <th className="pb-2.5 text-right pr-2">Due Fee</th>
                        <th className="pb-2.5 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {filteredStudents.map(student => (
                        <tr key={student.id} className="hover:bg-slate-900/40 text-slate-300">
                          <td className="py-3 pl-1 font-mono font-bold text-orange-400">{student.rollNo}</td>
                          <td className="py-3 font-semibold text-slate-200">{student.name}</td>
                          <td className="py-3">{student.classLevel}</td>
                          <td className="py-3 text-center">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              student.attendancePercentage >= 85 
                                ? 'bg-emerald-500/10 text-emerald-400' 
                                : student.attendancePercentage >= 75 
                                ? 'bg-orange-500/10 text-orange-400' 
                                : 'bg-red-500/10 text-red-400'
                            }`}>
                              {student.attendancePercentage}%
                            </span>
                          </td>
                          <td className="py-3 text-center">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              student.feeStatus === 'Paid' 
                                ? 'bg-emerald-500/10 text-emerald-400' 
                                : student.feeStatus === 'Pending' 
                                ? 'bg-orange-500/10 text-orange-400' 
                                : 'bg-red-500/10 text-red-400'
                            }`}>
                              {student.feeStatus}
                            </span>
                          </td>
                          <td className="py-3 text-right pr-2 font-mono text-slate-200">₹{student.feeDueAmount}</td>
                          <td className="py-3 text-center">
                            <button
                              id={`delete-student-${student.id}`}
                              onClick={() => handleDeleteStudent(student.id)}
                              className="text-red-400 hover:text-red-300 p-1 rounded-full hover:bg-red-500/10"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredStudents.length === 0 && (
                        <tr>
                          <td colSpan={7} className="text-center text-slate-500 py-6">No matching student roster found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 8: APPLICATIONS */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-white">Online Application Forms</h1>
              <p className="text-xs text-slate-400 mt-1">Review student admission registrations submitted online.</p>
            </div>

            {/* Registration Submissions */}
            <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                <FileText size={16} className="text-orange-400" />
                <span>Web Student Registration Forms ({registrations.length})</span>
              </h3>
              
              <div className="space-y-4">
                {registrations.map(reg => (
                  <div key={reg.id} className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2">
                      <div>
                        <h4 className="font-black text-sm text-slate-100">{reg.studentName}</h4>
                        <p className="text-xs text-slate-400">Father's Name: {reg.fatherName} • Class Target: <span className="text-orange-400 font-semibold">{reg.classLevel}</span></p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] text-slate-500 font-mono">{reg.submittedAt}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          reg.status === 'Approved' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : reg.status === 'Rejected' 
                            ? 'bg-red-500/10 text-red-400' 
                            : 'bg-orange-500/10 text-orange-400'
                        }`}>
                          {reg.status}
                        </span>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-300">
                      <div><span className="text-slate-500">Phone:</span> <span className="font-semibold text-slate-200">{reg.phone}</span></div>
                      <div><span className="text-slate-500">Email:</span> <span className="text-slate-200">{reg.email}</span></div>
                      <div><span className="text-slate-500">Previous School:</span> <span className="text-slate-200">{reg.prevSchool}</span></div>
                      <div><span className="text-slate-500">Prev Marks %:</span> <span className="text-slate-200 font-mono">{reg.prevPercentage}%</span></div>
                    </div>
                    <div className="text-xs">
                      <span className="text-slate-500">Residential Address:</span> <span className="text-slate-200">{reg.address}</span>
                    </div>

                    {reg.status === 'Pending' && (
                      <div className="flex justify-end space-x-2.5 pt-2 border-t border-slate-800/40">
                        <button
                          id={`reject-reg-${reg.id}`}
                          onClick={() => handleRejectForm(reg.id, 'reg')}
                          className="px-3 py-1.5 bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 font-bold rounded-lg text-xs transition-all cursor-pointer"
                        >
                          Reject Request
                        </button>
                        <button
                          id={`approve-reg-${reg.id}`}
                          onClick={() => handleApproveForm(reg.id, 'reg')}
                          className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition-all cursor-pointer"
                        >
                          Approve & Generate Roll
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {registrations.length === 0 && (
                  <p className="text-center text-slate-500 py-6 text-xs">No registrations submitted yet.</p>
                )}
              </div>
            </div>

            {/* Admission Forms */}
            <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
                <FileText size={16} className="text-orange-400" />
                <span>Web Admission Forms ({admissions.length})</span>
              </h3>

              <div className="space-y-4">
                {admissions.map(adm => (
                  <div key={adm.id} className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2">
                      <div>
                        <h4 className="font-black text-sm text-slate-100">{adm.studentName}</h4>
                        <p className="text-xs text-slate-400">Parents: {adm.fatherName} (F) • {adm.motherName} (M) • Class target: <span className="text-orange-400 font-semibold">{adm.classLevel}</span></p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] text-slate-500 font-mono">{adm.submittedAt}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          adm.status === 'Approved' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : adm.status === 'Rejected' 
                            ? 'bg-red-500/10 text-red-400' 
                            : 'bg-orange-500/10 text-orange-400'
                        }`}>
                          {adm.status}
                        </span>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-300">
                      <div><span className="text-slate-500">Phone:</span> <span className="font-semibold text-slate-200">{adm.phone}</span></div>
                      <div><span className="text-slate-500">Email:</span> <span className="text-slate-200">{adm.email}</span></div>
                      <div><span className="text-slate-500">Date of Birth:</span> <span className="text-slate-200 font-mono">{adm.dob}</span></div>
                      <div><span className="text-slate-500">Year:</span> <span className="text-slate-200">{adm.academicYear}</span></div>
                    </div>
                    <div className="text-xs">
                      <span className="text-slate-500">Address:</span> <span className="text-slate-200">{adm.address}</span>
                    </div>

                    {adm.status === 'Pending' && (
                      <div className="flex justify-end space-x-2.5 pt-2 border-t border-slate-800/40">
                        <button
                          id={`reject-adm-${adm.id}`}
                          onClick={() => handleRejectForm(adm.id, 'adm')}
                          className="px-3 py-1.5 bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 font-bold rounded-lg text-xs transition-all cursor-pointer"
                        >
                          Reject Admission
                        </button>
                        <button
                          id={`approve-adm-${adm.id}`}
                          onClick={() => handleApproveForm(adm.id, 'adm')}
                          className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition-all cursor-pointer"
                        >
                          Confirm & Generate Roll
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {admissions.length === 0 && (
                  <p className="text-center text-slate-500 py-6 text-xs">No formal admissions submitted yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
export default TeacherPanel;
