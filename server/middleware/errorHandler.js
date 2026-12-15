export function notFound(_req, res) {
  res.status(404).json({ ok: false, message: "The requested resource was not found." });
}

export function errorHandler(err, _req, res, _next) {
  const status = err.status || (err.type === "entity.too.large" ? 413 : 500);
  const message =
    status === 413
      ? "Request body must be no larger than 10kb."
      : status >= 500
        ? "An unexpected server error occurred."
        : err.message || "The request could not be processed.";

  if (status >= 500) console.error(err);
  res.status(status).json({ ok: false, message });
}
