# Backend: Models Directory

This folder contains your MongoDB schemas defined using Mongoose.

## Implementation Plan

Define schemas for your collections, ensuring proper references (relations) between them:

1. **`User.js`**: (Name, Email, Password Hash, Role, ShopID reference)
2. **`Shop.js`**: (Shop Name, Logo URL, Address, Tax Info, Current Subscription Plan)
3. **`Branch.js`**: (Branch Name, Location, ShopID reference)
4. **`Product.js`**: (Name, SKU, Barcode, Price, Cost, Stock, Category, ShopID reference)
5. **`Category.js` / `Brand.js`**: (Name, ShopID reference)
6. **`Sale.js`**: (Total Amount, Discount, Tax, Payment Method, CustomerID reference, CashierID reference)
7. **`SaleItem.js`**: (SaleID reference, ProductID reference, Quantity, Unit Price)
8. **`Customer.js`**: (Name, Phone, WhatsApp, Total Due, ShopID reference)
9. **`Supplier.js`**: (Name, Contact, Total Owed, ShopID reference)
10. **`Purchase.js`**: (Supplier Purchase Orders)
11. **`Employee.js`**: (User reference, Salary, Join Date)
12. **`Attendance.js`**: (EmployeeID reference, Date, Status, Check-in/out times)
13. **`Credit.js` (Udhaar)**: (CustomerID reference, Amount, Type: Given/Received, Date)
14. **`Payment.js`**: (Subscription payments logic)
15. **`Subscription.js`**: (Plan Name, Expiry Date, ShopID reference)
16. **`Notification.js`**: (Low stock alerts, Payment reminders)
