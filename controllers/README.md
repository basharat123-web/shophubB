# Backend: Controllers Directory

This folder contains the core business logic for your Express.js API. Routes will call these controller functions.

## Implementation Plan

Create controllers for each core module:

1. **`authController.js`**: Signup, Login, Email Verification, Password Reset.
2. **`shopController.js`**: Create shop profile, update logo, add branches, configure tax settings.
3. **`inventoryController.js`**: Add product, update stock, handle barcode generation, trigger low stock alerts.
4. **`posController.js`**: Process sales checkout, apply discounts, generate invoice, handle returns.
5. **`customerController.js`**: Create customer profiles, update WhatsApp contact, track purchase history.
6. **`udhaarController.js`**: Record credit entries, add installment payments, calculate remaining balance.
7. **`supplierController.js`**: Add suppliers, log purchase orders, track supplier payments.
8. **`employeeController.js`**: Manage employee attendance, assign roles, view activity logs.
9. **`analyticsController.js`**: Calculate daily/monthly sales, profits, and top products for the dashboard.
10. **`subscriptionController.js`**: Handle SaaS billing, upgrade plans, check subscription status.
