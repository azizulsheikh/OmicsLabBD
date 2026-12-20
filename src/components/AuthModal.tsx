import React, { useState, useEffect } from 'react';
import {
  X,
  Check,
  GraduationCap,
  Search,
  BookOpen,
  Clock,
  CheckCircle2,
  AlertCircle,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { AdminStudentRecord, StudentAPI } from '../services/api';
import { Course } from '../types/course';
import {
  auth,
  googleProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User
} from '../firebase';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  courses?: Course[];
  onClose: () => void;
  onSuccess: (email: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  courses = [],
  onClose,
  onSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(auth.currentUser);
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [lookupQuery, setLookupQuery] = useState('');
  const [lookupResults, setLookupResults] = useState<AdminStudentRecord[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Registration state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'Rocket' | 'Bank / Card'>('bKash');
  const [transactionId, setTransactionId] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [registeredRecord, setRegisteredRecord] = useState<AdminStudentRecord | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        if (user.displayName && !fullName) setFullName(user.displayName);
        if (user.email && !email) setEmail(user.email);
        if (user.email && !lookupQuery) setLookupQuery(user.email);
        try {
          const myRecords = await StudentAPI.getMyEnrollments();
          if (myRecords.length > 0) {
            setLookupResults(myRecords);
          }
        } catch {
          // Ignore
        }
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    setMode(initialMode);
    setRegisteredRecord(null);
    setAuthError(null);
    if (courses.length > 0 && !selectedCourseId) {
      setSelectedCourseId(courses[0].id);
    }
    if (auth.currentUser) {
      if (auth.currentUser.displayName) setFullName(auth.currentUser.displayName);
      if (auth.currentUser.email) {
        setEmail(auth.currentUser.email);
        setLookupQuery(auth.currentUser.email);
      }
      StudentAPI.getMyEnrollments()
        .then((records) => {
          if (records.length > 0) setLookupResults(records);
        })
        .catch(() => {});
    }
  }, [initialMode, isOpen, courses]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setIsGoogleSigningIn(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const user = cred.user;
      setFirebaseUser(user);
      if (user.displayName) setFullName(user.displayName);
      if (user.email) {
        setEmail(user.email);
        setLookupQuery(user.email);
        onSuccess(user.email);
      }
      const myEnrollments = await StudentAPI.getMyEnrollments();
      setLookupResults(myEnrollments);
    } catch (err: any) {
      setAuthError(err?.message || 'Google Sign-In could not be completed.');
    } finally {
      setIsGoogleSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setFirebaseUser(null);
    setLookupResults(null);
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupQuery.trim()) return;
    setIsSearching(true);
    try {
      const results = await StudentAPI.lookupEnrollment(lookupQuery.trim());
      setLookupResults(results);
      if (results.length > 0) {
        onSuccess(results[0].email);
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsRegistering(true);
    try {
      const chosenCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
      const created = await StudentAPI.enrollStudent({
        fullName,
        email,
        phone,
        courseId: chosenCourse?.id || 'advanced-cadd-quantum-computatio-mxrerxl8',
        courseTitle: chosenCourse?.title || 'Batch 04: Advanced CADD & Quantum Computation',
        paymentMethod,
        senderNumber: phone,
        transactionId: transactionId.trim().toUpperCase() || 'PORTAL-REG'
      });
      if (created) {
        setRegisteredRecord(created);
        onSuccess(email);
      }
    } catch (err: any) {
      setAuthError(err?.message || 'Failed to save enrollment.');
    } finally {
      setIsRegistering(false);
    }
  };

  const getStatusBadge = (status: AdminStudentRecord['status']) => {
    if (status === 'Current') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span>Active Cohort (Verified)</span>
        </span>
      );
    }
    if (status === 'Alumni') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
          <GraduationCap className="w-3 h-3 text-blue-600" />
          <span>Completed Alumni</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
        <Clock className="w-3 h-3 text-amber-600" />
        <span>Enroll (Pending Admin Verification)</span>
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden overscroll-none">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 shadow-2xl border border-blue-100 relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-between gap-2 mb-4 pr-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center border border-slate-200 bg-white shrink-0">
              <img
                src="/assets/aistudio/a695d13e-f81c-4e9d-b540-4fac69933d35_e74163d0.png"
                alt="OmicsLab-BD"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-base block leading-tight">
                OmicsLab-BD Student Portal
              </span>
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Powered by Firebase Auth &amp; Firestore</span>
              </span>
            </div>
          </div>
        </div>

        {/* Firebase Google Authentication Banner */}
        <div className="mb-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          {firebaseUser ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {firebaseUser.photoURL ? (
                  <img
                    src={firebaseUser.photoURL}
                    alt={firebaseUser.displayName || 'Student'}
                    className="w-8 h-8 rounded-full border border-slate-300 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {(firebaseUser.displayName || firebaseUser.email || 'S').charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900 truncate">
                    {firebaseUser.displayName || 'Verified Student'}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono truncate">
                    {firebaseUser.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-200 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-600">
                <strong className="text-slate-900 block">Sign in with Google</strong>
                <span>Sync your course enrollments &amp; status with Firebase</span>
              </div>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isGoogleSigningIn}
                className="px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-300 shadow-2xs flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 disabled:opacity-50"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>{isGoogleSigningIn ? 'Signing in...' : 'Continue with Google'}</span>
              </button>
            </div>
          )}
        </div>

        {authError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setRegisteredRecord(null);
            }}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Check Enrollment Status
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setLookupResults(null);
            }}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            New Cohort Registration
          </button>
        </div>

        {mode === 'login' ? (
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-1">
              Student Enrollment &amp; Verification Lookup
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Enter your registered Email, Phone Number, or Payment TrxID to check your cohort verification status and enrolled courses.
            </p>

            <form onSubmit={handleLookup} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Email, Phone Number, or Transaction ID (TrxID)
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={lookupQuery}
                    onChange={(e) => setLookupQuery(e.target.value)}
                    placeholder="e.g., shuvoshahriar558@gmail.com or BK984210AX"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSearching}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSearching ? 'Checking Records...' : 'Check Enrollment Status'}
              </button>
            </form>

            {lookupResults !== null && (
              <div className="mt-5 pt-5 border-t border-slate-100">
                {lookupResults.length > 0 ? (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-700">
                      {`Found ${lookupResults.length} Enrollment Record${lookupResults.length > 1 ? 's' : ''}:`}
                    </div>
                    {lookupResults.map((rec) => (
                      <div
                        key={rec.id}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-extrabold text-slate-900 text-sm">{rec.name}</div>
                            <div className="text-slate-500 font-mono text-[11px]">{rec.email}</div>
                          </div>
                          {getStatusBadge(rec.status)}
                        </div>
                        <div className="pt-2 border-t border-slate-200/80">
                          <div className="text-[11px] text-slate-400">Enrolled Course</div>
                          <div className="font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                            <BookOpen className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span>{rec.courseTitle}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600">
                          <div>
                            <span className="text-slate-400">{'Payment: '}</span>
                            <strong className="text-slate-800 uppercase">{rec.paymentMethod || 'bKash'}</strong>
                          </div>
                          <div>
                            <span className="text-slate-400">{'TrxID: '}</span>
                            <strong className="font-mono text-slate-800">{rec.transactionId || 'Verified'}</strong>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">{`No enrollment found for "${lookupQuery}"`}</div>
                      <p className="text-[11px] text-amber-700 mt-0.5">
                        Please verify your email or TrxID, or switch to the <strong>New Cohort Registration</strong> tab to enroll in a course.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : registeredRecord ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-base">
              Registration Submitted!
            </h4>
            <p className="text-xs text-slate-600 mt-1 mb-4">
              {'Your enrollment for '}
              <strong>{registeredRecord.courseTitle}</strong>
              {' has been saved to the OmicsLab-BD Firebase Firestore database.'}
            </p>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1.5 mb-5">
              <div className="flex justify-between">
                <span className="text-slate-500">Student:</span>
                <span className="font-bold text-slate-900">{registeredRecord.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Email:</span>
                <span className="font-mono text-slate-800">{registeredRecord.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-bold text-amber-600">Enroll (Pending Verification)</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                maxLength={200}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Md Shahriar Shuvo"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@du.ac.bd"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={60}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Training Cohort *
              </label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-slate-800 text-xs font-semibold bg-white focus:outline-none focus:border-blue-500"
              >
                {courses.map((c) => {
                  const sFee = c.studentFee ?? (c.courseFee && c.courseFee >= 500 ? c.courseFee : 3000);
                  const pFee = c.professionalFee ?? 3500;
                  return (
                    <option key={c.id} value={c.id}>
                      {`${c.title} (Student: ৳${sFee} | Professional: ৳${pFee})`}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-slate-800 text-xs font-semibold bg-white focus:outline-none focus:border-blue-500"
                >
                  <option value="bKash">bKash</option>
                  <option value="Nagad">Nagad</option>
                  <option value="Rocket">Rocket</option>
                  <option value="Bank / Card">Bank / Card</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Transaction ID (TrxID) *
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. BK984210AX"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-slate-800 text-xs font-mono uppercase focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isRegistering}
              className="w-full py-3 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold rounded-lg text-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              {isRegistering ? 'Submitting Registration...' : 'Complete Cohort Registration'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
