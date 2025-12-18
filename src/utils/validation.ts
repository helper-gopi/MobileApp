/**
 * Input Validation Utilities
 */

export const validation = {
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  isValidPassword: (password: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
  },

  isValidPasswordStrength: (password: string): {
    score: number;
    message: string;
  } => {
    let score = 0;
    let message = 'Weak';

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*]/.test(password)) score++;

    if (score <= 2) {
      message = 'Weak';
    } else if (score <= 4) {
      message = 'Fair';
    } else if (score <= 5) {
      message = 'Good';
    } else {
      message = 'Strong';
    }

    return { score, message };
  },

  isValidName: (name: string): boolean => {
    return name.trim().length >= 2 && name.trim().length <= 50;
  },

  isValidOrgName: (orgName: string): boolean => {
    return orgName.trim().length >= 2 && orgName.trim().length <= 100;
  },

  isValidPhoneNumber: (phone: string): boolean => {
    const phoneRegex = /^[0-9\-\+\s\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  },
};

export const getPasswordStrengthColor = (score: number): string => {
  if (score <= 2) return '#EF4444'; // Red
  if (score <= 4) return '#F59E0B'; // Amber
  if (score <= 5) return '#FBBF24'; // Yellow
  return '#10B981'; // Green
};
