# Backend: Middleware Directory

This folder contains functions that run before your controllers, usually used for validation and security.

## Implementation Plan

1. **`authMiddleware.js`**:
   - `verifyToken`: Extracts the JWT from the `Authorization` header, verifies it, and attaches `req.user`. Returns 401 if invalid.

2. **`roleMiddleware.js`**:
   - `checkRole(allowedRoles)`: A factory function. If `req.user.role` is not in `allowedRoles` (e.g., `['Super Admin', 'Shop Owner']`), it returns 403 Forbidden.

3. **`errorMiddleware.js`**:
   - Global error handler (`app.use((err, req, res, next) => {...})`) to catch async errors and format responses nicely.

4. **`uploadMiddleware.js`**:
   - Configures `multer` for parsing multipart/form-data when uploading shop logos or product images before sending to Cloudinary.
