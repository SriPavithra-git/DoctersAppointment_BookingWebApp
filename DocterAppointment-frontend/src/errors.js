export function getApiErrorMessage(data, fallback = "Something went wrong. Please try again.") {
  if (!data) return fallback;
  if (typeof data === "string") return data;
  if (data.error) return data.error;
  if (data.message) return data.message;

  if (Array.isArray(data.errors) && data.errors.length > 0) {
    return data.errors
      .map((error) => error.defaultMessage || error.message || error.field)
      .filter(Boolean)
      .join(", ");
  }

  if (Array.isArray(data.fieldErrors) && data.fieldErrors.length > 0) {
    return data.fieldErrors
      .map((error) => error.defaultMessage || error.message || error.field)
      .filter(Boolean)
      .join(", ");
  }

  return fallback;
}
