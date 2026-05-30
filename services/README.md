# Backend: Services Directory

This folder contains integration logic for external 3rd party APIs and services.

## Implementation Plan

1. **`emailService.js`**:
   - Setup NodeMailer (e.g., with SendGrid, AWS SES, or SMTP).
   - Functions: `sendVerificationEmail(to, token)`, `sendPasswordReset(to, token)`.

2. **`storageService.js` (Cloudinary)**:
   - Setup Cloudinary SDK.
   - Functions: `uploadImage(fileBuffer)`, `deleteImage(publicId)`.

3. **`paymentService.js`**:
   - Integration with Stripe (and later JazzCash/EasyPaisa).
   - Functions: `createCheckoutSession(planId)`, `verifyWebhookSignature(req)`.

4. **`whatsappService.js` (Future Phase)**:
   - For sending Udhaar reminders and invoices via WhatsApp API.
