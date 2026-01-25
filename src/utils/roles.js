// Defines the exact role names used in your database
export const ROLES = {
  ADMIN: 'admin',
  PRINCIPAL: 'principal',
  TEACHER: 'teacher',
  PARENT: 'parent',
  STUDENT: 'student'
};

// Helper to get the correct dashboard URL based on the user's role
export const getDashboardPath = (role) => {
  switch (role) {
    case ROLES.ADMIN:
      return '/admin';
    case ROLES.PRINCIPAL:
      return '/principal';
    case ROLES.TEACHER:
      return '/teacher';
    case ROLES.PARENT:
      return '/parent';
    default:
      return '/';
  }
};

// Helper to check if a user has permission to view a page
export const hasPermission = (userRole, allowedRoles) => {
  if (!userRole || !allowedRoles) return false;
  return allowedRoles.includes(userRole);
};