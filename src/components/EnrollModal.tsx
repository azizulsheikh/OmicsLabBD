import React, { useState } from 'react';
import { Check, CheckCircle2, CreditCard, ShieldCheck, X } from 'lucide-react';
import { Course } from '../types/course';
import { StudentAPI } from '../services/api';

interface EnrollModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EnrollModal: React.FC<EnrollModalProps> = ({
  course,
  isOpen,
  onClose
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer'>('card');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !course) return null;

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
        paymentMethod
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
    setFullName('');
    setEmail('');
    setPhone('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-blue-100 relative my-8 animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-md"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
              Enrollment Confirmed!
            </h3>
            <p className="text-xs text-slate-600 mb-6 max-w-xs mx-auto">
              Welcome to <strong>{course.title}</strong>. A cohort onboarding invite and calendar pass have been dispatched to <strong>{email}</strong>.
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Student Name:</span>
                <span className="font-semibold text-slate-800">{fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Instructor:</span>
                <span className="font-semibold text-slate-800">{course.instructor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tuition Paid:</span>
                <span className="font-bold text-green-600">${course.currentPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Cohort Start:</span>
                <span className="font-semibold text-blue-600">{course.deadline}</span>
              </div>
            </div>

            <button
              onClick={handleDone}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-sm transition-colors"
            >
              Go to Student Dashboard
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600">
                Live Cohort Enrollment
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                {course.title}
              </h3>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                <span>{course.instructor}</span>
                <span>·</span>
                <span>{course.duration}</span>
                <span>·</span>
                <strong className="text-green-600 font-bold text-sm">
                  ${course.currentPrice}
                </strong>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Jennifer Smith"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Work / Personal Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jennifer@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-lg border flex items-center gap-2 text-left font-semibold ${
                      paymentMethod === 'card'
                        ? 'border-green-600 bg-green-50/50 text-green-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-green-600" />
                    <span>Credit Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`p-3 rounded-lg border flex items-center gap-2 text-left font-semibold ${
                      paymentMethod === 'transfer'
                        ? 'border-green-600 bg-green-50/50 text-green-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span>Invoice / Wire</span>
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 px-4 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold rounded-lg shadow-sm hover:shadow transition-all duration-150 flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? 'Processing Registration...' : `Pay $${course.currentPrice} & Complete Enrollment`}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>256-bit SSL encrypted. 14-day money-back guarantee.</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
