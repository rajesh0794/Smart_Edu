// Formats a Firestore Timestamp or JS Date to "12 Dec 2025"
export const formatDate = (date) => {
  if (!date) return '';
  
  // Handle Firestore Timestamp (which has a .toDate() method)
  const d = date.toDate ? date.toDate() : new Date(date);

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
};

// Formats a Firestore Timestamp to "10:30 AM"
export const formatTime = (date) => {
  if (!date) return '';
  const d = date.toDate ? date.toDate() : new Date(date);

  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(d);
};

// Formats numbers to Currency (e.g., ₹10,000)
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

// Capitalizes the first letter (e.g., "admin" -> "Admin")
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};