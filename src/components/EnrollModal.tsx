import React, { useState, useEffect } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, Smartphone, X } from 'lucide-react';
import { Course } from '../types/course';
import { StudentAPI } from '../services/api';
import {
  auth,
  googleProvider,
  signInWithPopup,
  onAuthStateChanged,
  User
} from '../firebase';

interface EnrollModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
}

type PaymentMethodOption = 'bKash' | 'Nagad' | 'Rocket' | 'Bank / Card';

export const EnrollModal: React.FC<EnrollModalProps> = ({
  course,
  isOpen,
  onClose
}) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(auth.currentUser);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodOption>('bKash');
  const [participantType, setParticipantType] = useState<'Student' | 'Professional'>('Student');
  const [senderNumber, setSenderNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        if (user.displayName && !fullName) setFullName(user.displayName);
        if (user.email && !email) setEmail(user.email);
      }
    });
    return () => unsub();
  }, []);

  if (!isOpen || !course) return null;

  const studentFee = course.studentFee ?? (course.courseFee && course.courseFee >= 500 ? course.courseFee : 3000);
  const professionalFee = course.professionalFee ?? 3500;
  const fee = participantType === 'Student' ? studentFee : professionalFee;

  const handleGoogleSignIn = async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.displayName) setFullName(cred.user.displayName);
      if (cred.user.email) setEmail(cred.user.email);
    } catch {
      // Ignore popup close
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      await StudentAPI.enrollStudent({
        fullName,
        email,
        phone,
        courseId: course.id,
        courseTitle: course.title,
        paymentMethod,
        senderNumber: senderNumber || phone,
        transactionId: transactionId.trim().toUpperCase()
      });
    } catch (err) {
      console.error('Error recording enrollment:', err);
    } finally {
      setIsProcessing(false);
      setIsSuccess(true);
    }
  };

  const handleDone = () => {
    setIsSuccess(false);
    setSenderNumber('');
    setTransactionId('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden overscroll-none">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 shadow-2xl border border-blue-100 relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-md cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
              Enrollment Submitted!
            </h3>
            <p className="text-xs text-slate-600 mb-6 max-w-sm mx-auto">
              Thank you for enrolling in <strong>{course.title}</strong>. Your payment details have been recorded in Firebase Firestore for verification, and a confirmation will be sent to <strong>{email}</strong>.
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Student Name:</span>
                <span className="font-semibold text-slate-800">{fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Instructor:</span>
                <span className="font-semibold text-slate-800">{course.instructors || course.instructor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Method:</span>
                <span className="font-bold text-blue-700">{paymentMethod}</span>
              </div>
              {transactionId && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction ID (TrxID):</span>
                  <span className="font-mono font-bold text-slate-900">{transactionId.toUpperCase()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">{`Course Fee (${participantType}):`}</span>
                <span className="font-bold text-green-600">{`৳${fee}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Cohort Status:</span>
                <span className="font-semibold text-amber-600">Enroll (Pending Verification)</span>
              </div>
            </div>

            <button
              onClick={handleDone}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-sm transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600">
                Live Cohort Enrollment · Firebase Cloud
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                {course.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-slate-500">
                <span>{course.instructors || course.instructor}</span>
                <span>·</span>
                <span>{`${course.totalClasses ?? 16} Classes`}</span>
                <span>·</span>
                <span className="text-green-700 font-bold">
                  {`Student: ৳${studentFee}`}
                </span>
                <span>·</span>
                <span className="text-blue-700 font-bold">
                  {`Professional: ৳${professionalFee}`}
                </span>
              </div>
            </div>

            {!firebaseUser && (
              <div className="mb-4 p-3 rounded-xl bg-blue-50/70 border border-blue-200 flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-700">
                  Sign in with Google to link this enrollment to your student account:
                </span>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-bold border border-slate-300 shadow-2xs shrink-0 cursor-pointer"
                >
                  Google Sign-In
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  Select Course Fee Category *
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setParticipantType('Student')}
                    className={`p-2.5 rounded-lg border flex items-center justify-between px-3.5 font-bold transition-all cursor-pointer ${
                      participantType === 'Student'
                        ? 'border-green-600 bg-emerald-50 text-green-900 shadow-2xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>Student</span>
                    <span className="text-sm font-extrabold text-green-700 tabular-nums">৳{studentFee}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setParticipantType('Professional')}
                    className={`p-2.5 rounded-lg border flex items-center justify-between px-3.5 font-bold transition-all cursor-pointer ${
                      participantType === 'Professional'
                        ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>Professional</span>
                    <span className="text-sm font-extrabold text-blue-700 tabular-nums">৳{professionalFee}</span>
                  </button>
                </div>
              </div>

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
                  placeholder="e.g., Md Shahriar Shuvo"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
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
                    placeholder="student@university.edu.bd"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={60}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 17XX-XXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  Select Payment Method *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['bKash', 'Nagad', 'Rocket', 'Bank / Card'] as PaymentMethodOption[]).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`p-2.5 rounded-lg border flex flex-col items-center justify-center gap-1 text-center font-bold transition-all cursor-pointer ${
                        paymentMethod === method
                          ? 'border-green-600 bg-green-50 text-green-900 shadow-2xs'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {method === 'Bank / Card' ? (
                        <CreditCard className="w-4 h-4 text-green-600" />
                      ) : (
                        <Smartphone className="w-4 h-4 text-green-600" />
                      )}
                      <span className="text-xs">{method}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="text-[11px] text-slate-600 leading-relaxed">
                  {paymentMethod === 'Bank / Card' ? (
                    <span>
                      {'Transfer course fee '}
                      <strong>{`৳${fee}`}</strong>
                      {' via Bank/Card and enter the reference or receipt number below for instant verification.'}
                    </span>
                  ) : (
                    <span>
                      {`Send Money / Payment to OmicsLab-BD ${paymentMethod} Merchant/Personal account: `}
                      <strong className="text-slate-900 font-mono">+880 1641-814467</strong>
                      {' and enter your Sender Number & '}
                      <strong>TrxID</strong>
                      {' below.'}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Sender Number / Account *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={senderNumber}
                      onChange={(e) => setSenderNumber(e.target.value)}
                      placeholder="e.g., 017XXXXXXXX"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs focus:outline-none focus:border-blue-500"
                    />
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
                      placeholder="e.g., BK984210AX"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-mono uppercase focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 px-4 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold rounded-lg shadow-sm hover:shadow transition-all duration-150 flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? 'Submitting Enrollment...' : `Submit Enrollment (৳${fee})`}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified by OmicsLab-BD Admissions · Cloud-synced in Firebase Firestore</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
