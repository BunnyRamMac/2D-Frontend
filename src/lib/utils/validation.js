export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    return { valid: false, error: "Email is required" };
  }

  if (!emailRegex.test(email)) {
    return { valid: false, error: "Invalid email format" };
  }

  return { valid: true, email: email.toLowerCase().trim() };
}

export function validatePassword(password) {
  if (!password) {
    return { valid: false, error: "Password is required" };
  }

  if (password.length < 8) {
    return { valid: false, error: "Password must be at least 8 characters" };
  }

  if (!/[A-Z]/.test(password)) {
    return {
      valid: false,
      error: "Password must contain at least one uppercase letter",
    };
  }

  if (!/[a-z]/.test(password)) {
    return {
      valid: false,
      error: "Password must contain at least one lowercase letter",
    };
  }

  if (!/[0-9]/.test(password)) {
    return { valid: false, error: "Password must contain at least one number" };
  }

  return { valid: true };
}

export function validatePhone(phone) {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, "");

  if (!cleaned) {
    return { valid: false, error: "Phone number is required" };
  }

  // Check length
  if (cleaned.length < 10 || cleaned.length > 15) {
    return { valid: false, error: "Invalid phone number length" };
  }

  // Indian phone validation (10 digits starting with 6-9)
  if (cleaned.length === 10) {
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      return { valid: false, error: "Invalid Indian phone number" };
    }
    return { valid: true, phone: "+91" + cleaned };
  }

  // International format
  if (!cleaned.startsWith("+")) {
    return { valid: true, phone: "+" + cleaned };
  }

  return { valid: true, phone: cleaned };
}

export function validateOTP(otp) {
  if (!otp) {
    return { valid: false, error: "OTP is required" };
  }

  if (!/^\d{6}$/.test(otp)) {
    return { valid: false, error: "OTP must be 6 digits" };
  }

  return { valid: true };
}

export function validateName(name) {
  if (!name) {
    return { valid: false, error: "Name is required" };
  }

  if (name.trim().length < 2) {
    return { valid: false, error: "Name must be at least 2 characters" };
  }

  return { valid: true, name: name.trim() };
}
