import { classifySensitivity, redactProtectedText, truncateToCodePointBoundary } from "@contextvault/shared";

const MAX_DISPLAY_ERROR_LENGTH = 360;

export function formatDisplayError(error: unknown, fallback: string): string {
  if (error instanceof Error && typeof error.message === "string" && error.message.trim().length > 0) {
    return sanitizeDisplayErrorMessage(error.message);
  }

  return fallback;
}

export function sanitizeDisplayErrorMessage(message: string, maxLength = MAX_DISPLAY_ERROR_LENGTH): string {
  const normalized = message.replace(/\s+/g, " ").trim();

  if (normalized.length === 0) {
    return "";
  }

  const sensitivity = classifySensitivity(normalized);
  const sanitized = sensitivity === "normal" ? normalized : redactProtectedText(normalized, sensitivity);

  if (maxLength <= 3 && sanitized.length > maxLength) {
    return ".".repeat(Math.max(0, maxLength));
  }

  return sanitized.length > maxLength
    ? `${truncateToCodePointBoundary(sanitized, Math.max(0, maxLength - 3)).trim()}...`
    : sanitized;
}
