# Backend: Routes Directory

This folder contains Express routing logic, mapping API endpoints to controller functions.

## Implementation Plan

Set up route files and apply necessary middleware:

1. **`authRoutes.js`**: `/api/auth/register`, `/api/auth/login`
2. **`shopRoutes.js`**: `/api/shop/`, `/api/shop/:id/branches` (Protect with Admin Auth)
3. **`inventoryRoutes.js`**: `/api/products`, `/api/categories` (Protect with Auth & Role middleware)
4. **`posRoutes.js`**: `/api/sales/checkout`, `/api/sales/returns`
5. **`customerRoutes.js`**: `/api/customers`
6. **`udhaarRoutes.js`**: `/api/udhaar`
7. **`supplierRoutes.js`**: `/api/suppliers`
8. **`employeeRoutes.js`**: `/api/employees`, `/api/attendance`
9. **`analyticsRoutes.js`**: `/api/dashboard/stats`
10. **`subscriptionRoutes.js`**: `/api/subscriptions/checkout`

**In `server.js` (Root)**, you will mount these like: `app.use('/api/products', inventoryRoutes);`
