// Checks if an email is valid using Regex
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

// Checks if password is strong enough (min 6 chars)
export const validatePassword = (password) => {
  return password && password.length >= 6;
};

// Checks for a valid 10-digit Indian phone number
export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  return re.test(phone);
};

// Generic check if a field is empty
export const isEmpty = (value) => {
  return !value || value.trim().length === 0;
};

// Returns an error object for a login form
export const validateLoginForm = (email, password) => {
  const errors = {};
  if (!validateEmail(email)) errors.email = "Invalid email address";
  if (!validatePassword(password)) errors.password = "Password must be at least 6 characters";
  return errors;
};