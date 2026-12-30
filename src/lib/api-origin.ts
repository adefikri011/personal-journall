export function isTrustedRequestOrigin(request: Request) {
  const requestOrigin = request.headers.get("origin");
  if (!requestOrigin) return false;

  const trustedOrigins = [
    process.env.BETTER_AUTH_URL,
    ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? "").split(","),
  ]
    .map((value: string | undefined) => {
      try {
        return value?.trim() ? new URL(value.trim()).origin : null;
      } catch {
        return null;
      }
    })
    .filter((origin): origin is string => origin !== null);

  return trustedOrigins.includes(requestOrigin);
}
