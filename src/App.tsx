import React, { useState, useEffect } from 'react';
import PasscodeLock from './components/PasscodeLock';
import StudentDashboard from './components/StudentDashboard';
import TeacherPanel from './components/TeacherPanel';
import { 
  Student, Note, Homework, Notice, TestResult, 
  AttendanceRecord, RegistrationSubmission, AdmissionSubmission 
} from './types';
import { 
  INITIAL_STUDENTS, INITIAL_NOTES, INITIAL_HOMEWORK, INITIAL_NOTICES, 
  INITIAL_RESULTS, INITIAL_ATTENDANCE, loadFromLocalStorage 
} from './mockData';

export default function App() {
  // Passcode lock state - look up local storage
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Teacher panel routing state
  const [isTeacherPanelActive, setIsTeacherPanelActive] = useState(false);

  // Theme state (Dark Mode by default to give a high-end glowing green badge appearance)
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Shared Global States (Synchronized via LocalStorage)
  const [students, setStudents] = useState<Student[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [homeworks, setHomeworks] = useState<Homework[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [results, setResults] = useState<TestResult[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationSubmission[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionSubmission[]>([]);

  // Load state on startup
  useEffect(() => {
    // Check unlock state
    const unlockedSession = localStorage.getItem('gyan_vistar_app_unlocked');
    if (unlockedSession === 'true') {
      setIsUnlocked(true);
    }

    // Load states with defaults
    setStudents(loadFromLocalStorage<Student[]>('students', INITIAL_STUDENTS));
    setNotes(loadFromLocalStorage<Note[]>('notes', INITIAL_NOTES));
    setHomeworks(loadFromLocalStorage<Homework[]>('homework', INITIAL_HOMEWORK));
    setNotices(loadFromLocalStorage<Notice[]>('notices', INITIAL_NOTICES));
    setResults(loadFromLocalStorage<TestResult[]>('results', INITIAL_RESULTS));
    setAttendanceRecords(loadFromLocalStorage<AttendanceRecord[]>('attendance', INITIAL_ATTENDANCE));
    setRegistrations(loadFromLocalStorage<RegistrationSubmission[]>('registrations', []));
    setAdmissions(loadFromLocalStorage<AdmissionSubmission[]>('admissions', []));

    // Theme initialization
    const savedTheme = localStorage.getItem('gyan_vistar_dark_theme');
    if (savedTheme !== null) {
      setIsDarkMode(savedTheme === 'true');
    }
  }, []);

  // Sync theme
  useEffect(() => {
    localStorage.setItem('gyan_vistar_dark_theme', isDarkMode.toString());
  }, [isDarkMode]);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  const handleLockApp = () => {
    localStorage.removeItem('gyan_vistar_app_unlocked');
    setIsUnlocked(false);
  };

  // Switch between Teacher and Student dashboards
  const handleEnterTeacherPanel = () => {
    setIsTeacherPanelActive(true);
  };

  const handleBackToStudentSide = () => {
    setIsTeacherPanelActive(false);
  };

  // RENDER SWITCHBOARD
  if (!isUnlocked) {
    return <PasscodeLock onUnlock={handleUnlock} />;
  }

  if (isTeacherPanelActive) {
    return (
      <TeacherPanel
        onBack={handleBackToStudentSide}
        students={students}
        setStudents={setStudents}
        notes={notes}
        setNotes={setNotes}
        homeworks={homeworks}
        setHomeworks={setHomeworks}
        notices={notices}
        setNotices={setNotices}
        results={results}
        setResults={setResults}
        attendanceRecords={attendanceRecords}
        setAttendanceRecords={setAttendanceRecords}
        registrations={registrations}
        setRegistrations={setRegistrations}
        admissions={admissions}
        setAdmissions={setAdmissions}
      />
    );
  }

  return (
    <StudentDashboard
      students={students}
      notes={notes}
      homeworks={homeworks}
      notices={notices}
      results={results}
      attendanceRecords={attendanceRecords}
      registrations={registrations}
      setRegistrations={setRegistrations}
      admissions={admissions}
      setAdmissions={setAdmissions}
      isDarkMode={isDarkMode}
      setIsDarkMode={setIsDarkMode}
      onEnterTeacherPanel={handleEnterTeacherPanel}
      onLockApp={handleLockApp}
    />
  );
}
