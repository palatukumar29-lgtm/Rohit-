import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, FileText, Bell, Calendar, Award, CheckCircle, AlertCircle, 
  Phone, MapPin, Send, Plus, Users, ShieldAlert, ChevronDown, ChevronUp, 
  Sun, Moon, Sparkles, BookCheck, ClipboardList, HelpCircle, Image, 
  CreditCard, ExternalLink, Menu, X, Check, Lock, Search, RefreshCw, MessageSquare
} from 'lucide-react';
import { 
  Note, Homework, Notice, ExamSchedule, TestResult, Student, 
  AttendanceRecord, GalleryItem, FAQItem, RegistrationSubmission, AdmissionSubmission 
} from '../types';
import { 
  INITIAL_COURSES, INITIAL_GALLERY, INITIAL_FAQS, loadFromLocalStorage, saveToLocalStorage 
} from '../mockData';
import GyanLogo from './GyanLogo';

interface StudentDashboardProps {
  students: Student[];
  notes: Note[];
  homeworks: Homework[];
  notices: Notice[];
  results: TestResult[];
  attendanceRecords: AttendanceRecord[];
  registrations: RegistrationSubmission[];
  setRegistrations: React.Dispatch<React.SetStateAction<RegistrationSubmission[]>>;
  admissions: AdmissionSubmission[];
  setAdmissions: React.Dispatch<React.SetStateAction<AdmissionSubmission[]>>;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  onEnterTeacherPanel: () => void;
  onLockApp: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  students,
  notes,
  homeworks,
  notices,
  results,
  attendanceRecords,
  registrations,
  setRegistrations,
  admissions,
  setAdmissions,
  isDarkMode,
  setIsDarkMode,
  onEnterTeacherPanel,
  onLockApp
}) => {
  // Navigation State
  // 'home' | 'about' | 'courses' | 'notes' | 'homework' | 'notices' | 'exams' | 'results' | 'gallery' | 'contact' | 'forms' | 'faq'
  const [activeScreen, setActiveScreen] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Student Roll Search states (to personalize dashboard!)
  const [searchRoll, setSearchRoll] = useState('');
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [searchError, setSearchError] = useState('');
  const [searchedResults, setSearchedResults] = useState<TestResult[]>([]);
  const [searchedAttendance, setSearchedAttendance] = useState<AttendanceRecord[]>([]);

  // Forms state
  const [regForm, setRegForm] = useState({ studentName: '', fatherName: '', classLevel: 'Class 10', phone: '', email: '', address: '', prevSchool: '', prevPercentage: '' });
  const [admForm, setAdmForm] = useState({ studentName: '', fatherName: '', motherName: '', dob: '', gender: 'Male', classLevel: 'Class 10', phone: '', email: '', address: '', academicYear: '2026-2027' });
  const [contactForm, setContactForm] = useState({ name: '', phone: '', query: '' });

  // Filters
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'Classroom' | 'Events' | 'Toppers' | 'Inauguration'>('All');
  const [faqExpanded, setFaqExpanded] = useState<string | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Download simulation state
  const [downloadingNote, setDownloadingNote] = useState<Note | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Fee Payment Simulation
  const [payingStudent, setPayingStudent] = useState<Student | null>(null);
  const [isPaying, setIsPaying] = useState(false);

  // Status banners
  const [toast, setToast] = useState({ text: '', type: 'success' as 'success' | 'error' });

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast({ text: '', type: 'success' }), 3000);
  };

  // Perform student profile search on roll number
  const handleProfileLookup = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanRoll = searchRoll.trim().toUpperCase();
    if (!cleanRoll) return;

    const match = students.find(s => s.rollNo === cleanRoll);
    if (match) {
      setCurrentStudent(match);
      setSearchError('');
      
      // Filter test results & attendance records dynamically!
      const matchedResults = results.filter(r => r.studentRoll === cleanRoll);
      const matchedAttendance = attendanceRecords.filter(r => r.rollNo === cleanRoll);
      setSearchedResults(matchedResults);
      setSearchedAttendance(matchedAttendance);

      // Save roll to localStorage for persistent auto-login/remembering profile
      localStorage.setItem('gyan_vistar_saved_roll', cleanRoll);
      showToast(`Welcome back, ${match.name}! Profile loaded.`);
    } else {
      setCurrentStudent(null);
      setSearchError('Roll number not found. Try GYAN101, GYAN102, GYAN103...');
      setSearchedResults([]);
      setSearchedAttendance([]);
    }
  };

  // Auto-load saved roll number if any
  useEffect(() => {
    const savedRoll = localStorage.getItem('gyan_vistar_saved_roll');
    if (savedRoll) {
      setSearchRoll(savedRoll);
      // Perform profile lookup
      const match = students.find(s => s.rollNo === savedRoll);
      if (match) {
        setCurrentStudent(match);
        setSearchedResults(results.filter(r => r.studentRoll === savedRoll));
        setSearchedAttendance(attendanceRecords.filter(r => r.rollNo === savedRoll));
      }
    }
  }, [students, results, attendanceRecords]);

  // Handle student log out (profile clear)
  const handleClearProfile = () => {
    localStorage.removeItem('gyan_vistar_saved_roll');
    setCurrentStudent(null);
    setSearchRoll('');
    setSearchedResults([]);
    setSearchedAttendance([]);
    showToast('Student profile logged out.');
  };

  // Note Downloader Simulator
  const handleDownloadNote = (note: Note) => {
    setDownloadingNote(note);
    setDownloadProgress(0);
    
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadingNote(null);
            showToast(`Downloaded: ${note.title} (${note.size}) successfully!`);
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };

  // Fee payment simulator
  const handlePayFee = () => {
    if (!currentStudent) return;
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      // Update fee status in students list
      const updatedStudents = students.map(s => {
        if (s.id === currentStudent.id) {
          return { ...s, feeStatus: 'Paid' as const, feeDueAmount: 0 };
        }
        return s;
      });
      
      // Save
      saveToLocalStorage('students', updatedStudents);
      setCurrentStudent(prev => prev ? { ...prev, feeStatus: 'Paid', feeDueAmount: 0 } : null);
      showToast('Fee paid successfully! Receipt generated.', 'success');
    }, 2000);
  };

  // Submit Student Registration Form
  const handleRegSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.studentName || !regForm.fatherName || !regForm.phone) {
      return showToast('Please fill out all required fields', 'error');
    }

    const newSubmission: RegistrationSubmission = {
      id: `reg_${Date.now()}`,
      studentName: regForm.studentName,
      fatherName: regForm.fatherName,
      classLevel: regForm.classLevel,
      phone: regForm.phone,
      email: regForm.email || 'N/A',
      address: regForm.address || 'N/A',
      prevSchool: regForm.prevSchool || 'N/A',
      prevPercentage: regForm.prevPercentage || '0',
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };

    const updated = [newSubmission, ...registrations];
    setRegistrations(updated);
    saveToLocalStorage('registrations', updated);
    
    setRegForm({ studentName: '', fatherName: '', classLevel: 'Class 10', phone: '', email: '', address: '', prevSchool: '', prevPercentage: '' });
    showToast('Registration submitted successfully! Counselor will call you.');
  };

  // Submit Admission Form
  const handleAdmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admForm.studentName || !admForm.fatherName || !admForm.motherName || !admForm.phone) {
      return showToast('Please complete required fields', 'error');
    }

    const newSubmission: AdmissionSubmission = {
      id: `adm_${Date.now()}`,
      studentName: admForm.studentName,
      fatherName: admForm.fatherName,
      motherName: admForm.motherName,
      dob: admForm.dob || '2010-01-01',
      gender: admForm.gender,
      classLevel: admForm.classLevel,
      phone: admForm.phone,
      email: admForm.email || 'N/A',
      address: admForm.address || 'N/A',
      academicYear: admForm.academicYear,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };

    const updated = [newSubmission, ...admissions];
    setAdmissions(updated);
    saveToLocalStorage('admissions', updated);

    setAdmForm({ studentName: '', fatherName: '', motherName: '', dob: '', gender: 'Male', classLevel: 'Class 10', phone: '', email: '', address: '', academicYear: '2026-2027' });
    showToast('Formal admission application submitted! Reception desk will review.');
  };

  // Submit Contact Query Form
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone || !contactForm.query) {
      return showToast('Please complete all contact query fields', 'error');
    }
    setContactForm({ name: '', phone: '', query: '' });
    showToast('Message sent! Teacher will respond shortly.');
  };

  // Menu items list
  const MENU_ITEMS = [
    { id: 'home', label: 'Home Dashboard', icon: <ClipboardList size={16} /> },
    { id: 'about', label: 'About Coaching', icon: <Sparkles size={16} /> },
    { id: 'courses', label: 'Offered Courses', icon: <BookOpen size={16} /> },
    { id: 'notes', label: 'Daily PDF Notes', icon: <FileText size={16} /> },
    { id: 'homework', label: 'Homework Taskboard', icon: <BookCheck size={16} /> },
    { id: 'notices', label: 'Notice Board', icon: <Bell size={16} /> },
    { id: 'exams', label: 'Exam Schedule', icon: <Calendar size={16} /> },
    { id: 'results', label: 'Academic Results', icon: <Award size={16} /> },
    { id: 'gallery', label: 'Coaching Gallery', icon: <Image size={16} /> },
    { id: 'forms', label: 'Admission Forms', icon: <Plus size={16} /> },
    { id: 'faq', label: 'Admission FAQ', icon: <HelpCircle size={16} /> },
    { id: 'contact', label: 'Contact Helpdesk', icon: <Phone size={16} /> },
  ];

  // Dynamic Theme Colors
  const themeClass = isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800';
  const cardThemeClass = isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100 shadow-xl' : 'bg-white border-slate-200 text-slate-800 shadow-md';
  const inputThemeClass = isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-900';

  // Global search filtering for Notes, Homeworks, and Notices by title or keyword
  const filteredNotes = notes.filter(n => {
    const query = globalSearchQuery.toLowerCase();
    return (
      (n.title && n.title.toLowerCase().includes(query)) ||
      (n.subject && n.subject.toLowerCase().includes(query)) ||
      (n.classLevel && n.classLevel.toLowerCase().includes(query))
    );
  });

  const filteredHomeworks = homeworks.filter(h => {
    const query = globalSearchQuery.toLowerCase();
    return (
      (h.title && h.title.toLowerCase().includes(query)) ||
      (h.description && h.description.toLowerCase().includes(query)) ||
      (h.subject && h.subject.toLowerCase().includes(query)) ||
      (h.classLevel && h.classLevel.toLowerCase().includes(query))
    );
  });

  const filteredNotices = notices.filter(n => {
    const query = globalSearchQuery.toLowerCase();
    return (
      (n.title && n.title.toLowerCase().includes(query)) ||
      (n.content && n.content.toLowerCase().includes(query)) ||
      (n.category && n.category.toLowerCase().includes(query))
    );
  });

  const totalResultsCount = filteredNotes.length + filteredHomeworks.length + filteredNotices.length;

  return (
    <div className={`min-h-screen ${themeClass} font-sans flex flex-col relative`}>
      
      {/* Toast feedback Banner */}
      <AnimatePresence>
        {toast.text && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-[99] flex items-center space-x-3 px-4 py-3 border rounded-2xl shadow-xl backdrop-blur-md max-w-sm ${
              toast.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300'
                : 'bg-red-950/90 border-red-500/30 text-red-300'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            <span className="text-xs font-semibold leading-relaxed">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Downloading Modal Simulator */}
      <AnimatePresence>
        {downloadingNote && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-sm text-center text-white"
            >
              <RefreshCw className="animate-spin text-orange-500 mx-auto mb-4" size={32} />
              <h3 className="font-bold text-sm text-slate-100">Simulating Secure PDF Download</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto truncate">{downloadingNote.title}</p>
              
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mt-5 border border-slate-800">
                <div className="bg-orange-500 h-full transition-all duration-150" style={{ width: `${downloadProgress}%` }} />
              </div>
              <span className="text-[10px] text-orange-400 font-bold block mt-2 font-mono">{downloadProgress}% Completing</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TOP HEADER BAR */}
      <header className={`sticky top-0 z-40 border-b flex items-center justify-between px-4 py-3.5 ${
        isDarkMode ? 'bg-slate-950/90 border-slate-800/80 backdrop-blur-md' : 'bg-white/95 border-slate-200/80 backdrop-blur-md'
      }`}>
        <div className="flex items-center space-x-3">
          <button
            id="mobile-nav-toggle"
            onClick={() => setIsMobileMenuOpen(true)}
            className={`p-1.5 rounded-xl border ${
              isDarkMode ? 'hover:bg-slate-900 border-slate-800 text-slate-300' : 'hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <Menu size={18} />
          </button>
          
          <div className="flex items-center space-x-2">
            <GyanLogo size={36} glow={false} />
            <div>
              <h2 className="text-sm font-black tracking-tight uppercase leading-none font-sans">Gyan Vistar</h2>
              <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest block leading-none mt-0.5">Coaching Centre</span>
            </div>
          </div>
        </div>

        {/* Header Right toggles */}
        <div className="flex items-center space-x-2">
          {/* Light/Dark mode toggle */}
          <button
            id="toggle-theme-mode"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-xl border transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-amber-400 hover:text-amber-300' : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Teacher Desk Entry */}
          <button
            id="teacher-desk-portal"
            onClick={onEnterTeacherPanel}
            className="hidden sm:flex items-center space-x-1 px-3 py-1.5 bg-orange-500 hover:bg-orange-400 text-white font-bold text-xs rounded-xl cursor-pointer transition-all shadow-md shadow-orange-950/15"
          >
            <Lock size={12} />
            <span>Teacher Portal</span>
          </button>

          {/* Lock App */}
          <button
            id="lock-app-shield"
            onClick={onLockApp}
            className={`p-2 rounded-xl border hover:border-red-500/30 hover:text-red-400 ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
            }`}
            title="Lock Application"
          >
            <Lock size={16} />
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER NAVIGATION MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 bottom-0 left-0 w-72 z-50 flex flex-col p-5 border-r ${
                isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-4 border-slate-800/20">
                <div className="flex items-center space-x-2">
                  <GyanLogo size={42} glow={false} />
                  <div>
                    <h3 className="font-extrabold text-sm uppercase">Gyan Vistar</h3>
                    <span className="text-[10px] text-emerald-500 font-bold tracking-widest block uppercase">Coaching Centre</span>
                  </div>
                </div>
                <button
                  id="close-mobile-nav"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-500/10"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto space-y-1 pr-1">
                {MENU_ITEMS.map(item => (
                  <button
                    id={`mobile-tab-${item.id}`}
                    key={item.id}
                    onClick={() => {
                      setActiveScreen(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      activeScreen === item.id
                        ? 'bg-blue-600 text-white font-bold'
                        : isDarkMode
                        ? 'text-slate-400 hover:text-white hover:bg-slate-900'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Sidebar Footer (Portal redirection) */}
              <div className="border-t pt-4 border-slate-800/20 space-y-2 text-center">
                <button
                  id="mobile-teacher-desk"
                  onClick={() => {
                    onEnterTeacherPanel();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-orange-400 hover:text-orange-300 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Lock size={12} />
                  <span>Teacher Entry Portal</span>
                </button>
                <span className="text-[9px] text-slate-500">Gyan Vistar Hybrid v1.2</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* VIEWPORT AREA */}
      <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">

        {/* Global Search Bar */}
        <div className={`mb-6 p-4 rounded-3xl border flex flex-col sm:flex-row items-center gap-3 ${cardThemeClass}`}>
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              id="global-keyword-search"
              type="text"
              placeholder="Search Notes, Homework, Notices by title or keyword (e.g. Physics, Quadratic, Syllabus)..."
              value={globalSearchQuery}
              onChange={e => setGlobalSearchQuery(e.target.value)}
              className={`w-full rounded-2xl py-2.5 pl-10 pr-10 text-xs outline-none ${inputThemeClass}`}
            />
            {globalSearchQuery && (
              <button
                id="clear-global-search"
                onClick={() => setGlobalSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 p-1 rounded-full hover:bg-slate-500/10"
              >
                <X size={14} />
              </button>
            )}
          </div>
          {globalSearchQuery && (
            <button
              id="exit-search-mode"
              onClick={() => setGlobalSearchQuery('')}
              className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors shrink-0 px-3 py-2 bg-red-500/5 hover:bg-red-500/10 rounded-xl border border-red-500/15 cursor-pointer"
            >
              Clear Search
            </button>
          )}
        </div>

        {globalSearchQuery ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/10 pb-4">
              <div>
                <h1 className="text-xl font-bold font-sans flex items-center space-x-2">
                  <Search size={20} className="text-orange-500 animate-pulse" />
                  <span>Search Results</span>
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Showing results for "<span className="text-orange-400 font-semibold">{globalSearchQuery}</span>" — Found <span className="font-bold text-white bg-blue-600 px-2 py-0.5 rounded-md font-mono">{totalResultsCount}</span> matching items
                </p>
              </div>
              <button
                id="reset-search-results"
                onClick={() => setGlobalSearchQuery('')}
                className="text-xs font-bold text-blue-500 hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <span>← Back to {MENU_ITEMS.find(item => item.id === activeScreen)?.label || 'Dashboard'}</span>
              </button>
            </div>

            {totalResultsCount > 0 ? (
              <div className="space-y-8">
                {/* 1. MATCHING NOTES SECTION */}
                {filteredNotes.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-extrabold text-sm flex items-center space-x-2 text-orange-400">
                      <FileText size={16} />
                      <span>Matching Revision Notes ({filteredNotes.length})</span>
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {filteredNotes.map(note => (
                        <div key={note.id} className={`border rounded-3xl p-5 flex flex-col justify-between ${cardThemeClass}`}>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                                {note.subject}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono font-bold">{note.classLevel}</span>
                            </div>

                            <h3 className="font-black text-sm text-slate-100 leading-snug">{note.title}</h3>
                            
                            <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-mono font-medium">
                              <span>Uploaded: {note.uploadDate}</span>
                              <span>Size: {note.size}</span>
                            </div>
                          </div>

                          <button
                            id={`search-download-pdf-${note.id}`}
                            onClick={() => handleDownloadNote(note)}
                            className="w-full mt-4 py-2 bg-slate-500/5 hover:bg-slate-500/10 text-orange-500 border border-orange-500/15 font-bold text-xs rounded-xl cursor-pointer text-center flex items-center justify-center space-x-1.5"
                          >
                            <FileText size={14} />
                            <span>Download PDF Notes</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. MATCHING HOMEWORKS SECTION */}
                {filteredHomeworks.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-extrabold text-sm flex items-center space-x-2 text-blue-400">
                      <BookCheck size={16} />
                      <span>Matching Homework Tasks ({filteredHomeworks.length})</span>
                    </h3>
                    <div className="space-y-4">
                      {filteredHomeworks.map(hw => (
                        <div key={hw.id} className={`border rounded-3xl p-5 ${cardThemeClass}`}>
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-800/10 pb-3 mb-3">
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <span className="bg-slate-500/15 text-slate-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase">
                                  {hw.subject}
                                </span>
                                <span className="text-blue-500 font-bold text-xs">{hw.classLevel}</span>
                              </div>
                              <h3 className="font-black text-sm text-slate-100 mt-1">{hw.title}</h3>
                            </div>
                            <div className="text-right text-[10px] text-slate-400 font-mono">
                              <p>ASSIGNED: {hw.assignedDate}</p>
                              <p className="text-red-400 font-bold mt-0.5">DUE DATE: {hw.dueDate}</p>
                            </div>
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed font-medium">{hw.description}</p>
                          
                          <div className="mt-4 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                            <span className="flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                              <span>Pending Verification</span>
                            </span>
                            <button
                              id={`search-mark-hw-complete-${hw.id}`}
                              onClick={() => showToast('Marked as Completed! Show your physical notebook to your teacher.', 'success')}
                              className="text-xs font-bold text-blue-500 hover:underline cursor-pointer"
                            >
                              Mark Done on App
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. MATCHING NOTICES SECTION */}
                {filteredNotices.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-extrabold text-sm flex items-center space-x-2 text-purple-400">
                      <Bell size={16} />
                      <span>Matching Notices & Announcements ({filteredNotices.length})</span>
                    </h3>
                    <div className="space-y-4 max-w-3xl">
                      {filteredNotices.map(notice => (
                        <div key={notice.id} className={`border rounded-3xl p-5 ${cardThemeClass}`}>
                          <div className="flex items-center justify-between border-b border-slate-800/10 pb-2.5 mb-2.5">
                            <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                              notice.category === 'Important' 
                                ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                                : notice.category === 'Exam'
                                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                : 'bg-slate-500/10 text-slate-300'
                            }`}>
                              {notice.category}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono font-semibold">{notice.date}</span>
                          </div>
                          <h3 className="font-extrabold text-sm text-slate-100">{notice.title}</h3>
                          <p className="text-xs text-slate-400 mt-2 leading-relaxed font-medium">{notice.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className={`p-8 rounded-3xl border text-center ${cardThemeClass} space-y-4 py-16`}>
                <div className="p-4 bg-slate-500/5 rounded-full w-16 h-16 flex items-center justify-center mx-auto text-slate-400">
                  <AlertCircle size={32} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-sm text-slate-200">No results found</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    We couldn't find any Notes, Homework, or Notices matching "<span className="text-orange-400 font-semibold">{globalSearchQuery}</span>".
                  </p>
                </div>
                
                {/* Popular Keywords suggestions */}
                <div className="pt-4 max-w-lg mx-auto">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-2.5">Popular searches</span>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {['Physics', 'Math', 'Organic', 'Electrostatics', 'Homework', 'Syllabus', 'Test', 'Circular'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => setGlobalSearchQuery(tag)}
                        className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all hover:bg-slate-500/10 cursor-pointer ${
                          isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* ============================================== */}
            {/* 1. SCREEN: HOME DASHBOARD */}
            {activeScreen === 'home' && (
          <div className="space-y-6">
            
            {/* Main Welcome Hero */}
            <div className={`p-6 rounded-3xl border relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 ${
              isDarkMode 
                ? 'bg-gradient-to-r from-slate-900 via-blue-950/20 to-slate-900 border-slate-800' 
                : 'bg-gradient-to-r from-blue-500/10 via-orange-500/5 to-white border-blue-100'
            }`}>
              <div className="space-y-2 text-center md:text-left z-10 max-w-lg">
                <div className="inline-flex items-center space-x-1.5 bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  <Sparkles size={10} />
                  <span>Interactive Hybrid App</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                  Welcome to Gyan Vistar Coaching Centre
                </h1>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  We provide expert academic guidance for Class 9–12 & target preparation for JEE/NEET. Search with your Student Roll Number to view personalized logs.
                </p>
              </div>

              {/* Custom floating illustration card */}
              <div className="relative shrink-0 select-none hidden md:block">
                <GyanLogo size={120} />
              </div>
            </div>

            {/* PERSONALIZED STUDENT PROFILE LOCKER */}
            <div className={`border rounded-3xl p-5 ${cardThemeClass}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/10 pb-4 mb-4">
                <div>
                  <h3 className="font-extrabold text-sm flex items-center space-x-2">
                    <Users size={16} className="text-orange-500" />
                    <span>Personalized Student Profile locker</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Check attendance register, pending dues, and score reports instantly.</p>
                </div>
                {currentStudent && (
                  <button
                    id="profile-logout-desk"
                    onClick={handleClearProfile}
                    className="text-[10px] font-bold text-red-400 hover:underline flex items-center space-x-1 bg-red-500/5 px-2.5 py-1 border border-red-500/15 rounded-lg"
                  >
                    <X size={10} />
                    <span>Logout Profile ({currentStudent.rollNo})</span>
                  </button>
                )}
              </div>

              {!currentStudent ? (
                <form onSubmit={handleProfileLookup} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      id="student-roll-search"
                      type="text"
                      placeholder="Enter Student Roll Number (e.g. GYAN101, GYAN102, GYAN103)"
                      value={searchRoll}
                      onChange={e => setSearchRoll(e.target.value)}
                      className={`w-full rounded-2xl py-3 pl-10 pr-4 text-xs font-mono outline-none uppercase tracking-widest ${inputThemeClass}`}
                    />
                  </div>
                  <button
                    id="search-profile-submit"
                    type="submit"
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl text-xs tracking-wider transition-all cursor-pointer shadow-md shadow-blue-950/20 shrink-0"
                  >
                    LOAD PROFILE
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  {/* Student quick view card */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-500/5 p-4 rounded-2xl border border-slate-800/10">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Student Name</span>
                      <p className="text-sm font-black text-slate-100 mt-0.5">{currentStudent.name}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Roll Code</span>
                      <p className="text-sm font-mono font-bold text-orange-400 mt-0.5">{currentStudent.rollNo}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Standard Batch</span>
                      <p className="text-sm font-bold text-blue-400 mt-0.5">{currentStudent.classLevel}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Guardian Phone</span>
                      <p className="text-sm font-semibold text-slate-300 mt-0.5">{currentStudent.phone}</p>
                    </div>
                  </div>

                  {/* Student dynamic metrics (Attendance, Fee Status, Latest Rank) */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    {/* Attendance summary */}
                    <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Attendance Percentage</span>
                        <span className="text-blue-400"><Calendar size={14} /></span>
                      </div>
                      <div className="my-1 flex items-baseline space-x-1.5">
                        <span className="text-2xl font-black text-white">{currentStudent.attendancePercentage}%</span>
                        <span className="text-[9px] text-slate-400">Monthly</span>
                      </div>
                      <span className={`text-[9px] font-bold ${currentStudent.attendancePercentage >= 85 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {currentStudent.attendancePercentage >= 85 ? '✓ Satisfactory attendance' : '⚠ Action Required: Below 85%'}
                      </span>
                    </div>

                    {/* Fee Status Summary */}
                    <div className="p-4 bg-orange-500/5 rounded-2xl border border-orange-500/10 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Outstanding Fee</span>
                        <span className="text-orange-400"><CreditCard size={14} /></span>
                      </div>
                      <div className="my-1 flex items-baseline space-x-1.5">
                        <span className="text-2xl font-black text-white">₹{currentStudent.feeDueAmount}</span>
                        <span className="text-[9px] text-slate-400">Due</span>
                      </div>
                      {currentStudent.feeStatus === 'Paid' ? (
                        <span className="text-[9px] font-bold text-emerald-400 flex items-center space-x-1">
                          <span>✓ Dues Paid completely</span>
                        </span>
                      ) : (
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[9px] font-bold text-red-400 uppercase tracking-wide">Pending Payment</span>
                          <button
                            id="pay-fees-mock"
                            onClick={handlePayFee}
                            disabled={isPaying}
                            className="bg-orange-500 hover:bg-orange-400 disabled:bg-slate-700 text-white font-black text-[9px] py-1 px-2.5 rounded-lg cursor-pointer transition-all uppercase"
                          >
                            {isPaying ? 'Processing...' : 'Pay Dues'}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Latest Mock Score card */}
                    <div className="p-4 bg-purple-500/5 rounded-2xl border border-purple-500/10 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Latest Test Rank</span>
                        <span className="text-purple-400"><Award size={14} /></span>
                      </div>
                      <div className="my-1 flex items-baseline space-x-1.5">
                        <span className="text-2xl font-black text-white">
                          {searchedResults.length > 0 ? `#${searchedResults[0].rank}` : 'N/A'}
                        </span>
                        <span className="text-[9px] text-slate-400">Rank</span>
                      </div>
                      <span className="text-[9px] text-slate-400 truncate">
                        {searchedResults.length > 0 
                          ? `${searchedResults[0].subject} (${searchedResults[0].marksObtained}/${searchedResults[0].totalMarks})` 
                          : 'No test scores recorded yet'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {searchError && (
                <p className="text-xs text-red-400 font-medium flex items-center space-x-1 mt-3 bg-red-950/20 border border-red-900/25 p-2.5 rounded-xl">
                  <AlertCircle size={14} />
                  <span>{searchError}</span>
                </p>
              )}
            </div>

            {/* Quick Action Category grid */}
            <div className="space-y-3">
              <h3 className="font-extrabold text-sm tracking-tight">Academic Categories</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { id: 'notes', label: 'Study Notes', icon: <FileText className="text-blue-500" /> },
                  { id: 'homework', label: 'Homeworks', icon: <BookCheck className="text-orange-500" /> },
                  { id: 'notices', label: 'Announcement Board', icon: <Bell className="text-purple-500" /> },
                  { id: 'exams', label: 'Exam Timings', icon: <Calendar className="text-emerald-500" /> },
                  { id: 'forms', label: 'Online Admission', icon: <Plus className="text-rose-500" /> },
                  { id: 'contact', label: 'Call Helpdesk', icon: <Phone className="text-indigo-500" /> },
                ].map((item, i) => (
                  <button
                    id={`quick-access-${item.id}`}
                    key={i}
                    onClick={() => setActiveScreen(item.id)}
                    className={`p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-center space-y-2 hover:translate-y-[-2px] hover:shadow-md cursor-pointer ${cardThemeClass}`}
                  >
                    <div className="p-3 bg-slate-500/5 rounded-2xl">
                      {item.icon}
                    </div>
                    <span className="text-xs font-bold leading-tight">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Notices Feed Board */}
            <div className="w-full">
              
              {/* Notice Board Preview */}
              <div className={`w-full border rounded-3xl p-5 flex flex-col justify-between ${cardThemeClass}`}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800/10 pb-3">
                    <h3 className="font-extrabold text-sm">
                      Important Notice Board
                    </h3>
                    <button 
                      onClick={() => setActiveScreen('notices')} 
                      className="text-[10px] font-bold text-blue-500 hover:underline"
                    >
                      View All Board
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {notices.slice(0, 3).map(not => (
                      <div key={not.id} className="text-xs p-3.5 bg-slate-500/5 rounded-2xl border border-slate-800/5 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                            not.category === 'Important' ? 'bg-red-500/10 text-red-400' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {not.category}
                          </span>
                          <span className="text-[9px] text-slate-500 font-mono">{not.date}</span>
                        </div>
                        <h4 className="font-bold text-slate-200">{not.title}</h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">{not.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ============================================== */}
        {/* 2. SCREEN: ABOUT COACHING */}
        {activeScreen === 'about' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">About Gyan Vistar</h1>
              <p className="text-xs text-slate-400 mt-1">Our vision, coaching principles, and dedicated leadership.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Box 1: Core credentials */}
              <div className={`border rounded-3xl p-5 space-y-4 ${cardThemeClass}`}>
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                  <Sparkles size={20} />
                </div>
                <h3 className="font-extrabold text-sm">Gyan Vistar Legacy</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  At Gyan Vistar Coaching Centre, we are dedicated to fostering conceptual clarity and academic rigor. Established with the vision of bridging gaps in standard school syllabi, we cater specifically to students of Class 9, 10, 11, and 12, alongside target boards and elite entrance examinations (JEE & NEET).
                </p>
                <div className="border-t border-slate-800/10 pt-3 text-[11px] text-slate-400 space-y-1">
                  <p><span className="font-bold text-orange-400">Founded:</span> 2018</p>
                  <p><span className="font-bold text-blue-400">Mentors count:</span> 12+ Specialized Faculty</p>
                  <p><span className="font-bold text-emerald-400">Successful Alumni:</span> 2500+ Students</p>
                </div>
              </div>

              {/* Box 2: Director/Founder Address */}
              <div className={`border rounded-3xl p-5 space-y-4 ${cardThemeClass} md:col-span-2`}>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center font-black shrink-0">
                    RM
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-300">Message from the Founders</h4>
                    <p className="text-sm font-black text-slate-100">Rohit Maurya & Academic Board</p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed italic">
                  "Education is not the learning of facts, but the training of the mind to think. At Gyan Vistar, our primary focus is eliminating the fear of competitive subjects like Physics, Mathematics, and Organic Chemistry by developing interactive, step-by-step logic sheets. We believe every child has the potential to break records provided they receive synchronized guidance."
                </p>

                <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                  <div className="p-3 bg-slate-500/5 border border-slate-800/5 rounded-2xl">
                    <h5 className="font-bold text-xs text-white">Our Vision</h5>
                    <p className="text-[10px] text-slate-400 mt-1">To become the most trusted community hub for student-centric education and elite competition training.</p>
                  </div>
                  <div className="p-3 bg-slate-500/5 border border-slate-800/5 rounded-2xl">
                    <h5 className="font-bold text-xs text-white">Our Mission</h5>
                    <p className="text-[10px] text-slate-400 mt-1">To deploy premium digital-material integrations alongside physical monitoring to guide dynamic child growth.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 3. SCREEN: OFFERED COURSES */}
        {activeScreen === 'courses' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Offered Courses Program</h1>
              <p className="text-xs text-slate-400 mt-1">Curriculum structures for secondary school standard & competitive exams target.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {INITIAL_COURSES.map(course => (
                <div key={course.id} className={`border rounded-3xl p-5 flex flex-col justify-between ${cardThemeClass}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                        {course.badge}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold font-mono">{course.duration}</span>
                    </div>

                    <h3 className="font-black text-sm text-slate-100">{course.title}</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">{course.description}</p>
                    
                    <div className="space-y-1.5 pt-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Key Subjects:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {course.subjects.map((sub, i) => (
                          <span key={i} className="bg-slate-500/10 text-slate-300 text-[10px] px-2 py-0.5 rounded-lg font-medium border border-slate-800/10">
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-800/10 pt-4 mt-4 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-mono">Admission Enquiry Open</span>
                    <button
                      id={`enquire-course-${course.id}`}
                      onClick={() => {
                        setRegForm(prev => ({ ...prev, classLevel: course.title }));
                        setActiveScreen('forms');
                      }}
                      className="text-xs font-bold text-orange-500 hover:text-orange-400 cursor-pointer"
                    >
                      Enquire Course →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 4. SCREEN: DAILY STUDY NOTES (PDF) */}
        {activeScreen === 'notes' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Daily Revision Notes (PDF)</h1>
              <p className="text-xs text-slate-400 mt-1">High-quality, teacher-verified PDF guides for key chapters.</p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
              {notes.map(note => (
                <div key={note.id} className={`border rounded-3xl p-5 flex flex-col justify-between ${cardThemeClass}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                        {note.subject}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold">{note.classLevel}</span>
                    </div>

                    <h3 className="font-black text-sm text-slate-100 leading-snug">{note.title}</h3>
                    
                    <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-mono font-medium">
                      <span>Uploaded: {note.uploadDate}</span>
                      <span>Size: {note.size}</span>
                    </div>
                  </div>

                  <button
                    id={`download-pdf-${note.id}`}
                    onClick={() => handleDownloadNote(note)}
                    className="w-full mt-4 py-2 bg-slate-500/5 hover:bg-slate-500/10 text-orange-500 border border-orange-500/15 font-bold text-xs rounded-xl cursor-pointer text-center flex items-center justify-center space-x-1.5"
                  >
                    <FileText size={14} />
                    <span>Download PDF Notes</span>
                  </button>
                </div>
              ))}
              {notes.length === 0 && (
                <p className="col-span-full text-center text-slate-500 py-12 text-xs">No study notes uploaded for student download yet.</p>
              )}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 5. SCREEN: HOMEWORK TASKBOARD */}
        {activeScreen === 'homework' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Daily Homework Assignments</h1>
              <p className="text-xs text-slate-400 mt-1">Complete your registers and submit them during morning standard class hours.</p>
            </div>

            <div className="space-y-4">
              {homeworks.map(hw => (
                <div key={hw.id} className={`border rounded-3xl p-5 ${cardThemeClass}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-800/10 pb-3 mb-3">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="bg-slate-500/15 text-slate-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase">
                          {hw.subject}
                        </span>
                        <span className="text-blue-500 font-bold text-xs">{hw.classLevel}</span>
                      </div>
                      <h3 className="font-black text-sm text-slate-100 mt-1">{hw.title}</h3>
                    </div>
                    <div className="text-right text-[10px] text-slate-400 font-mono">
                      <p>ASSIGNED: {hw.assignedDate}</p>
                      <p className="text-red-400 font-bold mt-0.5">DUE DATE: {hw.dueDate}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed font-medium">{hw.description}</p>
                  
                  <div className="mt-4 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                    <span className="flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                      <span>Pending Verification</span>
                    </span>
                    <button
                      id={`mark-hw-complete-${hw.id}`}
                      onClick={() => showToast('Marked as Completed! Show your physical notebook to your teacher.', 'success')}
                      className="text-xs font-bold text-blue-500 hover:underline"
                    >
                      Mark Done on App
                    </button>
                  </div>
                </div>
              ))}
              {homeworks.length === 0 && (
                <p className="text-center text-slate-500 py-12 text-xs">No homework records registered for today.</p>
              )}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 6. SCREEN: NOTICE BOARD */}
        {activeScreen === 'notices' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Notice Board & Announcements</h1>
              <p className="text-xs text-slate-400 mt-1">Official circular timelines published by coaching management.</p>
            </div>

            <div className="space-y-4 max-w-3xl">
              {notices.map(notice => (
                <div key={notice.id} className={`border rounded-3xl p-5 ${cardThemeClass}`}>
                  <div className="flex items-center justify-between border-b border-slate-800/10 pb-2.5 mb-2.5">
                    <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                      notice.category === 'Important' 
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                        : notice.category === 'Exam'
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        : 'bg-slate-500/10 text-slate-300'
                    }`}>
                      {notice.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono font-semibold">{notice.date}</span>
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-100">{notice.title}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed font-medium">{notice.content}</p>
                </div>
              ))}
              {notices.length === 0 && (
                <p className="text-center text-slate-500 py-12 text-xs">Notice board is clear.</p>
              )}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 7. SCREEN: EXAM SCHEDULE */}
        {activeScreen === 'exams' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Exam Schedules & Syllabus</h1>
              <p className="text-xs text-slate-400 mt-1">Datesheets for regular mock simulators and unit target boards.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { id: 'ex1', examName: 'Monthly Unit Test - II', classLevel: 'Class 10', subject: 'Mathematics', date: '2026-07-15', time: '04:30 PM - 06:00 PM', syllabus: 'Chapter 3 (Pair of Linear Equations in Two Variables) & Chapter 4 (Quadratic Equations)' },
                { id: 'ex2', examName: 'Monthly Unit Test - II', classLevel: 'Class 10', subject: 'Science (Chemistry & Biology)', date: '2026-07-16', time: '04:30 PM - 06:00 PM', syllabus: 'Chemical Reactions & Equations, Acids, Bases & Salts; Life Processes (Respiration & Circulation)' },
                { id: 'ex3', examName: 'JEE Main Simulator Test #4', classLevel: 'Class 12 / JEE', subject: 'Physics, Chemistry & Math', date: '2026-07-19', time: '09:00 AM - 12:00 PM', syllabus: 'Electrostatics, Current Electricity, Solutions, Haloalkanes, Matrices, Determinants, Continuity & Differentiability' },
                { id: 'ex4', examName: 'NEET Mock Practice Test #6', classLevel: 'Class 11 / NEET', subject: 'Physics, Chemistry & Biology', date: '2026-07-19', time: '09:00 AM - 12:20 PM', syllabus: 'Kinematics, Laws of Motion, Mole Concept, Periodic Classification, Cell - Unit of Life, Plant Kingdom' }
              ].map(ex => (
                <div key={ex.id} className={`border rounded-3xl p-5 space-y-3.5 ${cardThemeClass}`}>
                  <div className="flex items-center justify-between border-b border-slate-800/10 pb-2.5">
                    <span className="text-xs font-black text-slate-100">{ex.examName}</span>
                    <span className="text-[10px] text-blue-500 font-bold uppercase">{ex.classLevel}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-300">
                    <div><span className="text-slate-500">Subject:</span> <span className="font-bold text-slate-200">{ex.subject}</span></div>
                    <div><span className="text-slate-500">Date:</span> <span className="font-bold text-orange-400 font-mono">{ex.date}</span></div>
                    <div className="col-span-2"><span className="text-slate-500">Timing:</span> <span className="text-slate-200 font-mono">{ex.time}</span></div>
                  </div>

                  <div className="bg-slate-500/5 p-3 rounded-2xl border border-slate-800/5 text-xs">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Syllabus Index:</span>
                    <p className="text-slate-400 font-medium leading-relaxed">{ex.syllabus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 8. SCREEN: ACADEMIC RESULTS */}
        {activeScreen === 'results' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Academic Test Results</h1>
              <p className="text-xs text-slate-400 mt-1">Custom performance records logged by Mentors board.</p>
            </div>

            <div className={`border rounded-3xl p-5 ${cardThemeClass} space-y-4`}>
              <div className="flex items-center space-x-2 border-b border-slate-800/10 pb-3">
                <Award size={16} className="text-purple-400" />
                <span className="font-bold text-xs uppercase tracking-wider">Search Report Card</span>
              </div>

              {!currentStudent ? (
                <div className="text-center py-6 text-xs text-slate-500 space-y-2">
                  <p>Please log in with your Student Roll Number on the Home Dashboard to access your full report cards.</p>
                  <button 
                    onClick={() => setActiveScreen('home')}
                    className="text-xs text-blue-500 hover:underline font-bold"
                  >
                    Go to Home Dashboard →
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-slate-500/5 p-3.5 rounded-2xl flex items-center justify-between text-xs border border-slate-800/5">
                    <div>
                      <span className="text-slate-500">Student:</span> <span className="font-bold text-slate-200">{currentStudent.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Roll:</span> <span className="font-mono text-orange-400 font-bold">{currentStudent.rollNo}</span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 font-medium">
                          <th className="pb-2 pl-1">Exam</th>
                          <th className="pb-2">Subject</th>
                          <th className="pb-2 text-center">Score Card</th>
                          <th className="pb-2 text-center">Rank</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/40">
                        {searchedResults.map(res => (
                          <tr key={res.id} className="text-slate-300">
                            <td className="py-3 pl-1 font-bold text-slate-200">{res.examName}</td>
                            <td className="py-3">{res.subject}</td>
                            <td className="py-3 text-center font-bold text-white">
                              {res.marksObtained} <span className="text-slate-500">/ {res.totalMarks}</span>
                            </td>
                            <td className="py-3 text-center">
                              <span className="bg-blue-500/10 text-blue-400 font-bold px-2 py-0.5 rounded text-[10px]">
                                Rank {res.rank}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {searchedResults.length === 0 && (
                          <tr>
                            <td colSpan={4} className="text-center text-slate-500 py-8">
                              No result sheets logged for Roll Code {currentStudent.rollNo} yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 9. SCREEN: GALLERY */}
        {activeScreen === 'gallery' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Coaching Media Gallery</h1>
              <p className="text-xs text-slate-400 mt-1">Snapshots of classroom activities, seminars, and record-breaking toppers.</p>
            </div>

            {/* Category Filter buttons */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Classroom', 'Events', 'Toppers', 'Inauguration'].map(cat => (
                <button
                  id={`gallery-filter-${cat}`}
                  key={cat}
                  onClick={() => setGalleryFilter(cat as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    galleryFilter === cat
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                      : isDarkMode
                      ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {INITIAL_GALLERY
                .filter(item => galleryFilter === 'All' || item.category === galleryFilter)
                .map(item => (
                  <div key={item.id} className={`border rounded-3xl overflow-hidden group ${cardThemeClass}`}>
                    <div className="aspect-video relative overflow-hidden bg-slate-900">
                      <img
                        src={item.url}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-[9px] font-bold text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded-md uppercase">
                        {item.category}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <h4 className="font-extrabold text-xs text-slate-100 group-hover:text-blue-400 transition-colors">{item.title}</h4>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 10. SCREEN: ONLINE REGISTRATIONS & ADMISSION FORMS */}
        {activeScreen === 'forms' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Online Admissions & Registrations</h1>
              <p className="text-xs text-slate-400 mt-1">Submit online application forms. Changes will sync with the Admin panel.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Form 1: Student registration */}
              <div className={`border rounded-3xl p-5 space-y-4 ${cardThemeClass}`}>
                <div className="border-b pb-2.5 border-slate-800/10">
                  <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2">
                    <Sparkles size={16} className="text-orange-400" />
                    <span>Quick Student Enquiry Registration</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Submit to trigger a general counseling callback.</p>
                </div>

                <form onSubmit={handleRegSubmit} className="space-y-3.5 text-xs font-medium">
                  <div>
                    <label className="block text-slate-400 mb-1">Student Name *</label>
                    <input
                      id="form-reg-name"
                      type="text"
                      required
                      value={regForm.studentName}
                      onChange={e => setRegForm({...regForm, studentName: e.target.value})}
                      placeholder="Enter Full Name"
                      className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1">Father's Name *</label>
                      <input
                        id="form-reg-father"
                        type="text"
                        required
                        value={regForm.fatherName}
                        onChange={e => setRegForm({...regForm, fatherName: e.target.value})}
                        placeholder="Father's Name"
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Target Class *</label>
                      <select
                        id="form-reg-class"
                        value={regForm.classLevel}
                        onChange={e => setRegForm({...regForm, classLevel: e.target.value})}
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      >
                        {['Class 9', 'Class 10', 'Class 11', 'Class 12', 'JEE Batch', 'NEET Batch'].map(cl => (
                          <option key={cl} value={cl}>{cl}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1">Mobile No *</label>
                      <input
                        id="form-reg-phone"
                        type="tel"
                        required
                        value={regForm.phone}
                        onChange={e => setRegForm({...regForm, phone: e.target.value})}
                        placeholder="98765xxxx"
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Prev Marks %</label>
                      <input
                        id="form-reg-percent"
                        type="text"
                        value={regForm.prevPercentage}
                        onChange={e => setRegForm({...regForm, prevPercentage: e.target.value})}
                        placeholder="e.g., 88.5"
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Residential Address</label>
                    <input
                      id="form-reg-address"
                      type="text"
                      value={regForm.address}
                      onChange={e => setRegForm({...regForm, address: e.target.value})}
                      placeholder="Locality, City"
                      className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                    />
                  </div>
                  <button
                    id="submit-form-reg"
                    type="submit"
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl transition-all cursor-pointer text-center"
                  >
                    Submit Quick Registration
                  </button>
                </form>
              </div>

              {/* Form 2: Detailed admission */}
              <div className={`border rounded-3xl p-5 space-y-4 ${cardThemeClass}`}>
                <div className="border-b pb-2.5 border-slate-800/10">
                  <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2">
                    <ClipboardList size={16} className="text-blue-400" />
                    <span>Formal Admission Application Form</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Formal application for dynamic registration roster.</p>
                </div>

                <form onSubmit={handleAdmSubmit} className="space-y-3.5 text-xs font-medium">
                  <div>
                    <label className="block text-slate-400 mb-1">Student Name *</label>
                    <input
                      id="form-adm-name"
                      type="text"
                      required
                      value={admForm.studentName}
                      onChange={e => setAdmForm({...admForm, studentName: e.target.value})}
                      placeholder="Enter Student Full Name"
                      className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1">Father's Name *</label>
                      <input
                        id="form-adm-father"
                        type="text"
                        required
                        value={admForm.fatherName}
                        onChange={e => setAdmForm({...admForm, fatherName: e.target.value})}
                        placeholder="Father's Name"
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Mother's Name *</label>
                      <input
                        id="form-adm-mother"
                        type="text"
                        required
                        value={admForm.motherName}
                        onChange={e => setAdmForm({...admForm, motherName: e.target.value})}
                        placeholder="Mother's Name"
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1">Date of Birth</label>
                      <input
                        id="form-adm-dob"
                        type="date"
                        value={admForm.dob}
                        onChange={e => setAdmForm({...admForm, dob: e.target.value})}
                        className={`w-full rounded-xl py-2 px-3 outline-none font-sans ${inputThemeClass}`}
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Gender</label>
                      <select
                        id="form-adm-gender"
                        value={admForm.gender}
                        onChange={e => setAdmForm({...admForm, gender: e.target.value})}
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-slate-400 mb-1">Standard target</label>
                      <select
                        id="form-adm-class"
                        value={admForm.classLevel}
                        onChange={e => setAdmForm({...admForm, classLevel: e.target.value})}
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      >
                        {['Class 9', 'Class 10', 'Class 11', 'Class 12'].map(cl => (
                          <option key={cl} value={cl}>{cl}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Parent Mobile *</label>
                      <input
                        id="form-adm-phone"
                        type="tel"
                        required
                        value={admForm.phone}
                        onChange={e => setAdmForm({...admForm, phone: e.target.value})}
                        placeholder="Mobile Number"
                        className={`w-full rounded-xl py-2 px-3 outline-none ${inputThemeClass}`}
                      />
                    </div>
                  </div>
                  <button
                    id="submit-form-adm"
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all cursor-pointer text-center"
                  >
                    Submit Formal Admission
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 11. SCREEN: ADMISSION FAQ */}
        {activeScreen === 'faq' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Admission FAQ Desk</h1>
              <p className="text-xs text-slate-400 mt-1">Frequently asked doubts regarding our batches, schedules, and policies.</p>
            </div>

            <div className="space-y-3.5 max-w-3xl">
              {INITIAL_FAQS.map(faq => (
                <div key={faq.id} className={`border rounded-2xl overflow-hidden ${cardThemeClass}`}>
                  <button
                    id={`faq-toggle-${faq.id}`}
                    onClick={() => setFaqExpanded(faqExpanded === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-4 text-xs font-bold text-left outline-none"
                  >
                    <span>{faq.question}</span>
                    <span className="text-slate-400 shrink-0">
                      {faqExpanded === faq.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>
                  
                  <AnimatePresence>
                    {faqExpanded === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-slate-800/10 bg-slate-500/5 text-xs text-slate-400 p-4 leading-relaxed font-medium"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================== */}
        {/* 12. SCREEN: CONTACT TEACHER */}
        {activeScreen === 'contact' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold font-sans">Contact & Helpdesk Support</h1>
              <p className="text-xs text-slate-400 mt-1">Get in touch directly via WhatsApp, direct call or maps directions.</p>
            </div>

            <div className="grid md:grid-cols-5 gap-6">
              
              {/* Left col: Direct communication shortcuts & Google maps placeholder */}
              <div className="md:col-span-2 space-y-4">
                
                {/* Communication buttons card */}
                <div className={`border rounded-3xl p-5 space-y-4.5 ${cardThemeClass}`}>
                  <h3 className="font-extrabold text-sm text-slate-100 border-b border-slate-800/10 pb-2">Direct Communication Desk</h3>
                  
                  {/* Whatsapp Button */}
                  <button
                    id="contact-whatsapp"
                    onClick={() => window.open('https://wa.me/919876543210?text=Hello%20Gyan%20Vistar%20Coaching%20Centre', '_blank')}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-2xl flex items-center justify-center space-x-2 cursor-pointer transition-all shadow-md shadow-emerald-950/20"
                  >
                    <MessageSquare size={16} />
                    <span>WhatsApp Admissions Desk</span>
                  </button>

                  {/* Call Button */}
                  <button
                    id="contact-call"
                    onClick={() => window.open('tel:919876543210')}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-2xl flex items-center justify-center space-x-2 cursor-pointer transition-all shadow-md shadow-blue-950/20"
                  >
                    <Phone size={16} />
                    <span>Call Academic Office</span>
                  </button>
                </div>

                {/* Google Maps Location */}
                <div className={`border rounded-3xl p-5 space-y-3 ${cardThemeClass}`}>
                  <h4 className="font-extrabold text-xs text-slate-100 flex items-center space-x-1.5">
                    <MapPin size={14} className="text-orange-500" />
                    <span>Google Maps Location Location</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                    Gyan Vistar Centre, 2nd Floor, Royal Arcade, Main Bazar City Road, Pin: 800001
                  </p>
                  
                  {/* Custom Map Vector representation */}
                  <div className="relative aspect-video rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center text-center p-4">
                    <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px]" />
                    <div className="z-10 space-y-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping block mx-auto" />
                      <p className="text-[10px] text-slate-400 font-mono">MAP LAT: 25.594095<br/>LNG: 85.137564</p>
                      <button
                        id="maps-direction-trigger"
                        onClick={() => window.open('https://maps.google.com/?q=Gyan+Vistar+Coaching+Centre', '_blank')}
                        className="bg-orange-500 hover:bg-orange-400 text-white font-black text-[9px] py-1 px-3 rounded-lg cursor-pointer transition-all inline-flex items-center space-x-1 uppercase"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink size={10} />
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right col: Send direct query message form */}
              <div className={`md:col-span-3 border rounded-3xl p-5 space-y-4 ${cardThemeClass} h-fit`}>
                <div className="border-b pb-2.5 border-slate-800/10">
                  <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-1.5">
                    <Send size={15} className="text-orange-400" />
                    <span>Send Message to Teacher</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Submit custom academic questions directly.</p>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-medium">
                  <div>
                    <label className="block text-slate-400 mb-1">Your Full Name *</label>
                    <input
                      id="form-contact-name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={e => setContactForm({...contactForm, name: e.target.value})}
                      placeholder="e.g., Rohit Sharma"
                      className={`w-full rounded-xl py-2.5 px-3.5 outline-none ${inputThemeClass}`}
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Contact Mobile Number *</label>
                    <input
                      id="form-contact-phone"
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={e => setContactForm({...contactForm, phone: e.target.value})}
                      placeholder="e.g., 9876543210"
                      className={`w-full rounded-xl py-2.5 px-3.5 outline-none ${inputThemeClass}`}
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Your Academic Query / Message *</label>
                    <textarea
                      id="form-contact-query"
                      required
                      rows={4}
                      value={contactForm.query}
                      onChange={e => setContactForm({...contactForm, query: e.target.value})}
                      placeholder="Type details about admission timings, or specific questions..."
                      className={`w-full rounded-xl py-2.5 px-3.5 outline-none font-sans ${inputThemeClass}`}
                    />
                  </div>
                  <button
                    id="submit-form-contact"
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all cursor-pointer text-center"
                  >
                    Send Query Message
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

          </>
        )}

      </main>

      {/* FOOTER SHORTCUTS FOR HANDHELD VIEWS */}
      <footer className={`border-t sm:hidden sticky bottom-0 z-40 py-1.5 flex items-center justify-around ${
        isDarkMode ? 'bg-slate-950/95 border-slate-800' : 'bg-white/95 border-slate-200'
      }`}>
        {[
          { id: 'home', label: 'Home', icon: <ClipboardList size={18} /> },
          { id: 'notes', label: 'Notes', icon: <FileText size={18} /> },
          { id: 'homework', label: 'Tasks', icon: <BookCheck size={18} /> },
          { id: 'forms', label: 'Apply', icon: <Plus size={18} /> },
          { id: 'contact', label: 'Contact', icon: <Phone size={18} /> }
        ].map(foot => (
          <button
            id={`foot-nav-${foot.id}`}
            key={foot.id}
            onClick={() => setActiveScreen(foot.id)}
            className={`flex flex-col items-center justify-center p-1.5 transition-colors cursor-pointer ${
              activeScreen === foot.id 
                ? 'text-orange-500 font-bold' 
                : isDarkMode 
                ? 'text-slate-500 hover:text-slate-300' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            {foot.icon}
            <span className="text-[9px] font-bold mt-1 tracking-wider">{foot.label}</span>
          </button>
        ))}
      </footer>
    </div>
  );
};
export default StudentDashboard;
