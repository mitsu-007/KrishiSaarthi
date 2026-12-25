import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { registerUser, verifyOtp } from '../../services/authApi';
import { validateIndianMobile } from '../../utils/validation';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Form/Input';
import { Sprout, Phone, ShieldCheck, ArrowRight, ArrowLeft, RefreshCw, KeyRound, CheckCircle2, UserCheck, Mail, User as UserIcon } from 'lucide-react';

type RegisterStep = 'form' | 'otp' | 'success';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginUser, isLoggedIn } = useAuth();

  // Redirect if logged in
  useEffect(() => {
    if (isLoggedIn) {
      navigate('/recommendation');
    }
  }, [isLoggedIn, navigate]);

  const [step, setStep] = useState<RegisterStep>('form');

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');

  // Validation Errors
  const [nameError, setNameError] = useState<string | null>(null);
  const [mobileError, setMobileError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);

  // OTP State
  const [otpValues, setOtpValues] = useState<string[]>(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Refs for 6-digit OTP input boxes
  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];

  // Resend Timer countdown
  useEffect(() => {
    let interval: any = null;
    if (step === 'otp' && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  const validateForm = (): boolean => {
    let valid = true;
    setNameError(null);
    setMobileError(null);
    setEmailError(null);
    setGeneralError(null);

    if (!fullName || fullName.trim().length < 2) {
      setNameError('Full name is required (minimum 2 characters)');
      valid = false;
    }

    const mobileValidation = validateIndianMobile(mobileNumber);
    if (!mobileValidation.isValid) {
      setMobileError(mobileValidation.error || 'Please enter a valid 10-digit mobile number');
      valid = false;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Please enter a valid email address');
      valid = false;
    }

    return valid;
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await registerUser({
        fullName: fullName.trim(),
        mobileNumber: mobileNumber.trim(),
        email: email.trim()
      });
      setStep('otp');
      setResendTimer(30);
      setCanResend(false);
      setOtpValues(['', '', '', '', '', '']);
      setTimeout(() => otpRefs[0].current?.focus(), 100);
    } catch (err: any) {
      setGeneralError(err?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otpValues];
    newOtp[index] = value.slice(-1);
    setOtpValues(newOtp);
    setGeneralError(null);

    if (value && index < 5) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    const fullOtp = otpValues.join('');
    if (fullOtp.length !== 6) {
      setGeneralError('Please enter complete 6-digit OTP code');
      return;
    }

    setIsLoading(true);

    try {
      await verifyOtp(mobileNumber, fullOtp);
      loginUser(fullName.trim() || mobileNumber);
      setStep('success');
    } catch (err: any) {
      setGeneralError(err?.message || 'Invalid OTP code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!canResend) return;
    setGeneralError(null);
    setIsLoading(true);
    try {
      await registerUser({
        fullName: fullName.trim(),
        mobileNumber: mobileNumber.trim(),
        email: email.trim()
      });
      setResendTimer(30);
      setCanResend(false);
      setOtpValues(['', '', '', '', '', '']);
      otpRefs[0].current?.focus();
    } catch (err: any) {
      setGeneralError(err?.message || 'Failed to resend OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  const maskedMobile = mobileNumber
    ? `+91 ******${mobileNumber.slice(-4)}`
    : '';

  return (
    <div className="min-h-screen bg-[#071510] text-white flex flex-col justify-center pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#0A9F6E] text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-950/40 border border-emerald-400/30">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Create Your Account
          </h2>
          <p className="text-xs text-white/60">
            AI-Powered Agricultural Support Platform
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-[#0B1F18]/60 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl space-y-6 text-white">
          <AnimatePresence mode="wait">
            {step === 'form' && (
              <motion.form
                key="step-form"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleRegisterSubmit}
                className="space-y-4"
              >
                <p className="text-xs text-white/70 mb-2">
                  Register to get personalized farming recommendations.
                </p>

                {generalError && (
                  <div className="p-3 bg-rose-950/40 border border-rose-400/30 rounded-xl text-xs text-rose-200 font-medium animate-error">
                    ⚠️ {generalError}
                  </div>
                )}

                {/* Full Name */}
                <div>
                  <label className="text-xs font-bold text-white block mb-1.5">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    rightSuffix={<UserIcon className="w-4 h-4 text-white/40" />}
                    error={nameError || undefined}
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="text-xs font-bold text-white block mb-1.5">
                    Mobile Number
                  </label>
                  <Input
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={mobileNumber}
                    onChange={(e) => {
                      setMobileNumber(e.target.value.replace(/\D/g, ''));
                      if (mobileError) setMobileError(null);
                    }}
                    leftPrefix="+91"
                    rightSuffix={<Phone className="w-4 h-4 text-white/40" />}
                    error={mobileError || undefined}
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="text-xs font-bold text-white block mb-1.5">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    rightSuffix={<Mail className="w-4 h-4 text-white/40" />}
                    error={emailError || undefined}
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  id="btn-register-submit"
                  isLoading={isLoading}
                  className="w-full mt-2 shadow-md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Register
                </Button>

                {/* Bottom Login Link Section */}
                <div className="pt-4 border-t border-white/12 text-center space-y-2">
                  <p className="text-xs font-semibold text-white/70">
                    Already have an account?
                  </p>
                  <Link
                    to="/login"
                    id="btn-register-go-login"
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 backdrop-blur-md text-emerald-300 font-bold text-sm shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer"
                  >
                    Login
                  </Link>
                </div>
              </motion.form>
            )}

            {step === 'otp' && (
              <motion.form
                key="step-otp"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleVerifyOtp}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    id="btn-register-change-details"
                    className="text-xs font-semibold text-white/60 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Change Details
                  </button>

                  <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                    Step 2 of 2
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <KeyRound className="w-5 h-5 text-emerald-400" />
                    Verify Your Account
                  </h3>
                  <p className="text-xs text-white/70">
                    We&apos;ve sent a 6-digit OTP to your registered mobile number <strong className="text-white">{maskedMobile}</strong>
                  </p>
                </div>

                <div>
                  <label className="text-xs font-bold text-white block mb-2">
                    6-Digit OTP Code
                  </label>
                  <div className="grid grid-cols-6 gap-2">
                    {otpValues.map((digit, index) => (
                      <input
                        key={index}
                        ref={otpRefs[index]}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        className={`w-full h-12 text-center text-lg font-black rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 ${
                          generalError
                            ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-500/20'
                            : 'border-white/15 focus:border-emerald-400 focus:ring-emerald-400/20'
                        } ${digit ? 'bg-emerald-500/20 border-emerald-400 font-bold text-emerald-300' : 'bg-white/10 text-white'}`}
                      />
                    ))}
                  </div>

                  {generalError && (
                    <p className="text-xs text-rose-300 font-medium mt-2 flex items-center gap-1 animate-error">
                      <span>⚠️</span>
                      <span>{generalError}</span>
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  id="btn-register-verify-otp"
                  isLoading={isLoading}
                  className="w-full shadow-md"
                  rightIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Verify & Create Account
                </Button>

                <div className="flex items-center justify-between text-xs pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="text-white/60 hover:text-white font-medium"
                  >
                    Change Details
                  </button>

                  <button
                    type="button"
                    disabled={!canResend || isLoading}
                    onClick={handleResendOtp}
                    className={`font-semibold ${
                      canResend ? 'text-emerald-400 hover:underline' : 'text-white/40 cursor-not-allowed'
                    }`}
                  >
                    {canResend ? 'Resend OTP' : `Resend in ${resendTimer}s`}
                  </button>
                </div>
              </motion.form>
            )}

            {step === 'success' && (
              <motion.div
                key="step-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-center space-y-6 py-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center mx-auto text-3xl shadow-xl">
                  🎉
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white tracking-tight">
                    Account Created Successfully!
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed max-w-xs mx-auto">
                    Your account has been created successfully. Welcome to KrishiSaarthi!
                  </p>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  id="btn-register-success-continue"
                  onClick={() => navigate('/recommendation')}
                  className="w-full shadow-md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Continue
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
