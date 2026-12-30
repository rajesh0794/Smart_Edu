export const ROLES = {
  ADMIN: 'admin',
  PRINCIPAL: 'principal',
  TEACHER: 'teacher',
  PARENT: 'parent',
  STUDENT: 'student',
};

export const getDashboardPath = (role) => {
  switch (role) {
    case ROLES.ADMIN:
      return '/admin/dashboard';
    case ROLES.PRINCIPAL:
      return '/principal/dashboard';
    case ROLES.TEACHER:
      return '/Dashboard/Teacher';
    case ROLES.PARENT:
      return '/Dashboard/Parent';
    default:
      return '/';
  }
};

export const hasPermission = (userRole, allowedRoles) => {
  if (!userRole || !allowedRoles) return false;
  return allowedRoles.includes(userRole);
};
