export const hasRoleAccess = <TRole extends string = string>(
  targetRoles?: TRole[],
  currentRoles?: TRole | TRole[],
): boolean => {
  if (!targetRoles || targetRoles.length === 0) return true;
  if (!currentRoles) return false;

  const userRoles = Array.isArray(currentRoles) ? currentRoles : [currentRoles];
  if (userRoles.length === 0) return false;

  return targetRoles.some((role) => userRoles.includes(role));
};
