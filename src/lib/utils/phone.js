export function formatPhoneDisplay(phone) {
  if (!phone) return "";

  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, "");

  // Indian format: +91 98765 43210
  if (
    cleaned.length === 10 ||
    (cleaned.length === 12 && cleaned.startsWith("91"))
  ) {
    const number = cleaned.length === 10 ? cleaned : cleaned.slice(2);
    return `+91 ${number.slice(0, 5)} ${number.slice(5)}`;
  }

  // International format
  return phone;
}

export function formatPhoneInput(value) {
  // Remove all non-numeric characters
  let cleaned = value.replace(/\D/g, "");

  // Limit to 10 digits for Indian numbers
  if (cleaned.length > 10) {
    cleaned = cleaned.slice(0, 10);
  }

  // Format as: 98765 43210
  if (cleaned.length > 5) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }

  return cleaned;
}

export function getPhoneCountryCode(phone) {
  const cleaned = phone.replace(/\D/g, "");

  if (cleaned.length === 10) {
    return "+91"; // India
  }

  // Extract country code from international format
  if (cleaned.startsWith("91") && cleaned.length === 12) {
    return "+91";
  }

  // Default
  return "+1";
}
