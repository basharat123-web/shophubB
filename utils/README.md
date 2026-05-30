# Backend: Utils Directory

This folder contains small, reusable helper functions that don't belong to any specific module.

## Implementation Plan

1. **`passwordUtils.js`**:
   - `hashPassword(plainText)` using `bcryptjs`.
   - `comparePassword(plainText, hash)`.

2. **`tokenUtils.js`**:
   - `generateJWT(userId, role)` using `jsonwebtoken`.
   - `generateRefreshToken()`.

3. **`barcodeUtils.js`**:
   - Functions to automatically generate unique SKU and Barcodes for products if not provided by the user.

4. **`pdfGenerator.js`**:
   - Functions using libraries like `pdfkit` or `puppeteer` to generate PDF receipts for POS billing.

5. **`responseHandler.js`**:
   - Standardize your API JSON responses: `{ success: true, data: {...}, message: "Success" }`.
