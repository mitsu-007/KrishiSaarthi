import { validateIndianMobile } from '../utils/validation';

// Base API URL placeholder for future backend integration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export interface OtpResponse {
  success: boolean;
  message: string;
  mobileNumber: string;
  sessionId?: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    mobileNumber: string;
    isLoggedIn: boolean;
  };
}

/**
 * Sends OTP to the farmer's mobile number.
 * Uses mock response for development prototype.
 */
export async function sendOtp(mobileNumber: string): Promise<OtpResponse> {
  const validation = validateIndianMobile(mobileNumber);
  if (!validation.isValid) {
    throw new Error(validation.error || 'Invalid mobile number');
  }

  // Future real API call structure
  if (API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobileNumber: `+91${mobileNumber}` })
      });
      if (!response.ok) {
        throw new Error('Failed to send OTP from backend');
      }
      return await response.json();
    } catch (err) {
      console.warn('Backend endpoint unreachable, falling back to prototype response:', err);
    }
  }

  // Prototype mock response (1.2s delay for realistic feel)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    success: true,
    message: `OTP sent successfully to +91 ${mobileNumber.slice(0, 5)} ${mobileNumber.slice(5)}`,
    mobileNumber: `+91${mobileNumber}`,
    sessionId: `sess_${Date.now()}`
  };
}

/**
 * Verifies 6-digit OTP code.
 * Prototype mock logic accepts any valid 6-digit code or test code '123456'.
 */
export async function verifyOtp(mobileNumber: string, otp: string): Promise<VerifyOtpResponse> {
  if (!otp || otp.length !== 6 || !/^\d+$/.test(otp)) {
    throw new Error('Please enter a valid 6-digit OTP code');
  }

  // Future real API call structure
  if (API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobileNumber: `+91${mobileNumber}`, otp })
      });
      if (!response.ok) {
        throw new Error('Invalid OTP code');
      }
      return await response.json();
    } catch (err) {
      console.warn('Backend endpoint unreachable, falling back to prototype response:', err);
    }
  }

  // Prototype mock verification
  await new Promise((resolve) => setTimeout(resolve, 1200));

  return {
    success: true,
    message: 'Mobile number verified successfully!',
    token: `mock_jwt_token_${Date.now()}`,
    user: {
      mobileNumber: `+91${mobileNumber}`,
      isLoggedIn: true
    }
  };
}

export async function logout(): Promise<{ success: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true };
}

export interface RegisterUserData {
  fullName: string;
  mobileNumber: string;
  email: string;
}

/**
 * Registers new user details and sends OTP.
 */
export async function registerUser(userData: RegisterUserData): Promise<OtpResponse> {
  const validation = validateIndianMobile(userData.mobileNumber);
  if (!validation.isValid) {
    throw new Error(validation.error || 'Invalid mobile number');
  }
  if (!userData.fullName || userData.fullName.trim().length < 2) {
    throw new Error('Please enter a valid full name');
  }
  if (!userData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email.trim())) {
    throw new Error('Please enter a valid email address');
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    success: true,
    message: `Verification OTP sent to +91 ${userData.mobileNumber.slice(0, 5)} ${userData.mobileNumber.slice(5)}`,
    mobileNumber: `+91${userData.mobileNumber}`,
    sessionId: `sess_reg_${Date.now()}`
  };
}
