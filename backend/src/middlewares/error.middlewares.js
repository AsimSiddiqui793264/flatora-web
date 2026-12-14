export const errorHandler = (err, _req, res, _next) => {
  let status = err.statusCode || 500;
  let message = err.message || "Something went wrong";
  if (err.code === 11000) [status, message] = [409, "This email is already registered"];
  else if (["ValidationError", "CastError", "MulterError"].includes(err.name)) status = 400;
  else if (["JsonWebTokenError", "TokenExpiredError"].includes(err.name)) [status, message] = [401, "Please sign in"];
  if (status === 500) console.error(err);
  res.status(status).json({ success: false, message });
};
