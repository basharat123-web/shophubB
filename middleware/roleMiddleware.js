// roleMiddleware exports a factory function verifying req.user.role bounds
module.exports = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized. Session context missing." });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden. Access denied for role: ${req.user.role}.`
      });
    }

    next();
  };
};
