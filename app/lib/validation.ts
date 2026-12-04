export function validatePassword(password: string, t: (key: never) => string): string | null {
  if (password.length < 6) return t("validation.passwordTooShort" as never);
  if (!/[A-Z]/.test(password)) return t("validation.passwordNeedsUppercase" as never);
  if (!/[a-z]/.test(password)) return t("validation.passwordNeedsLowercase" as never);
  if (!/\d/.test(password)) return t("validation.passwordNeedsNumber" as never);
  return null;
}
