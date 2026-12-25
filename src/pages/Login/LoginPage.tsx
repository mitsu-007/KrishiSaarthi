import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { sendOtp, verifyOtp } from '../../services/authApi';
import { validateIndianMobile } from '../../utils/validation';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Form/Input';
import { Sprout, Phone, ShieldCheck, ArrowRight, ArrowLeft, RefreshCw, KeyRound, CheckCircle2 } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginUser, isLoggedIn } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      navigate('/recommendation');
    }
  }, [isLoggedIn, navigate]);

  // Step state: 'mobile' | 'otp'
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');

  // Form State
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpValues, setOtpValues] = useState<string[]>(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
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

  // Resend Timer effect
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

  // Handle Step 1: Send OTP
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const validation = validateIndianMobile(mobileNumber);
    if (!validation.isValid) {
      setErrorMessage(validation.error || 'Please enter a valid 10-digit mobile number');
      return;
    }

    setIsLoading(true);

    try {
      await sendOtp(mobileNumber);
      setStep('otp');
      setResendTimer(30);
      setCanResend(false);
      // Auto focus first OTP box
      setTimeout(() => otpRefs[0].current?.focus(), 100);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle OTP Input Change
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otpValues];
    newOtp[index] = value.slice(-1); // Take last digit
    setOtpValues(newOtp);
    setErrorMessage(null);

    // Auto advance to next input box
    if (value && index < 5) {
      otpRefs[index + 1].current?.focus();
    }
  };

  // Handle KeyDown for Backspace in OTP boxes
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  // Handle Paste in OTP box
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split('');
      setOtpValues(digits);
      otpRefs[5].current?.focus();
    }
  };

  // Handle Step 2: Verify OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const fullOtp = otpValues.join('');
    if (fullOtp.length !== 6) {
      setErrorMessage('Please enter complete 6-digit OTP code');
      return;
    }

    setIsLoading(true);

    try {
      await verifyOtp(mobileNumber, fullOtp);
      loginUser(mobileNumber);
      navigate('/recommendation');
    } catch (err: any) {
      setErrorMessage(err?.message || 'Invalid OTP code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Resend OTP handler
  const handleResendOtp = async () => {
    if (!canResend) return;
    setErrorMessage(null);
    setIsLoading(true);
    try {
      await sendOtp(mobileNumber);
      setResendTimer(30);
      setCanResend(false);
      setOtpValues(['', '', '', '', '', '']);
      otpRefs[0].current?.focus();
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to resend OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  const maskedMobile = mobileNumber
    ? `+91 ${mobileNumber.slice(0, 2)}***** ${mobileNumber.slice(7)}`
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
            KrishiSaarthi Farmer Login
          </h2>
          <p className="text-xs text-white/60">
            AI-Powered Agricultural Support Platform
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-[#0B1F18]/60 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl space-y-6 text-white">
          <AnimatePresence mode="wait">
            {step === 'mobile' ? (
              /* STEP 1: MOBILE NUMBER FORM */
              <motion.form
                key="step-mobile"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSendOtp}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white">Login</h3>
                  <p className="text-xs text-white/70">
                    Enter your mobile number to continue.
                  </p>
                </div>

                {/* Mobile Number Input with Fixed +91 */}
                <div>
                  <label className="text-xs font-bold text-white block mb-1.5">
                    Mobile Number
                  </label>
                  <Input
                    type="tel"
                    maxLength={10}
                    placeholder="9876543210"
                    value={mobileNumber}
                    onChange={(e) => {
                      const cleaned = e.target.value.replace(/\D/g, '');
                      setMobileNumber(cleaned);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    leftPrefix="+91"
                    rightSuffix={<Phone className="w-4 h-4 text-white/40" />}
                    error={errorMessage || undefined}
                    helperText="Enter 10-digit mobile number without leading zeros"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  id="btn-login-continue"
                  isLoading={isLoading}
                  className="w-full shadow-md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Continue
                </Button>

                <div className="pt-3 pb-1 border-t border-white/12 text-center space-y-2">
                  <p className="text-xs font-semibold text-white/70">
                    Don&apos;t have an account?
                  </p>
                  <Link
                    to="/register"
                    id="btn-login-register-now"
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 backdrop-blur-md text-emerald-300 font-bold text-sm shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] text-center cursor-pointer"
                  >
                    Register Now
                  </Link>
                </div>

                <div className="pt-2 text-center">
                  <p className="text-[11px] text-white/50 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Your phone number is kept confidential & secure.
                  </p>
                </div>
              </motion.form>
            ) : (
              /* STEP 2: OTP VERIFICATION FORM */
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
                    onClick={() => {
                      setStep('mobile');
                      setErrorMessage(null);
                    }}
                    className="text-xs font-semibold text-white/60 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Change Number
                  </button>

                  <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                    Step 2 of 2
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <KeyRound className="w-5 h-5 text-emerald-400" />
                    Verify Your Number
                  </h3>
                  <p className="text-xs text-white/70">
                    Enter the 6-digit OTP sent to <strong className="text-white">{maskedMobile}</strong>
                  </p>
                </div>

                {/* 6-Digit OTP Box Grid */}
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
                        onPaste={handleOtpPaste}
                        className={`w-full h-12 text-center text-lg font-black bg-white/10 text-white rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 ${
                          errorMessage
                            ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-500/20'
                            : 'border-white/15 focus:border-emerald-400 focus:bg-white/15 focus:ring-emerald-400/20'
                        } ${digit ? 'bg-emerald-500/20 border-emerald-400 font-bold text-emerald-300' : ''}`}
                      />
                    ))}
                  </div>

                  {errorMessage && (
                    <p className="text-xs text-rose-300 font-medium mt-2 flex items-center gap-1 animate-error">
                      <span>⚠️</span>
                      <span>{errorMessage}</span>
                    </p>
                  )}
                </div>

                {/* Prototype helper alert */}
                <div className="p-3 bg-emerald-500/15 backdrop-blur-md rounded-xl border border-emerald-400/30 text-[11px] text-emerald-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Prototype Testing:</strong> Enter any 6-digit code (e.g. <strong>123456</strong>) to verify and proceed.
                  </span>
                </div>

                {/* Submit & Resend Buttons */}
                <div className="space-y-3">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    id="btn-verify-otp"
                    isLoading={isLoading}
                    className="w-full shadow-md"
                  >
                    Verify OTP
                  </Button>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-white/60">
                      Didn&apos;t receive code?
                    </span>

                    {canResend ? (
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        className="text-emerald-400 font-bold hover:underline flex items-center gap-1 transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Resend OTP
                      </button>
                    ) : (
                      <span className="text-white/40 font-medium">
                        Resend in {resendTimer}s
                      </span>
                    )}
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
