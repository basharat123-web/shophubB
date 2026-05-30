# Backend: Config Directory

This folder contains configurations for your app setup.

## Implementation Plan

1. **`db.js`**:
   - Contains the Mongoose connection logic (`mongoose.connect(process.env.MONGO_URI)`).
   - Handles connection events (connected, error, disconnected).

2. **`env.js` (Optional)**:
   - A centralized place to validate that all required `.env` variables exist on startup so the app crashes early if something is missing.

Required Environment Variables to prepare for:
- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `STRIPE_SECRET_KEY`
- `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`
