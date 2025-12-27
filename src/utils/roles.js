export const ROLES = {
  ADMIN: 'admin',
  PRINCIPAL: 'principal',
  TEACHER: 'teacher',
  PARENT: 'parent',
  STUDENT: 'student'
};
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
export const hasPermission = (userRole, allowedRoles) => {
  if (!userRole || !allowedRoles) return false;
  return allowedRoles.includes(userRole);
};