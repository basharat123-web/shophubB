// A pure JS mock PDF invoice generator avoiding SWC compiler or native blocks
exports.generateReceiptTextStream = (invoiceData) => {
  const { invoiceNumber, date, items, subtotal, tax, discount, total, paymentMethod } = invoiceData;

  const header = `
========================================
             SHOPHUB RETAIL             
========================================
Invoice: ${invoiceNumber}
Date: ${new Date(date).toLocaleString()}
Payment: ${paymentMethod}
----------------------------------------
Item            Qty x Price        Total
----------------------------------------`;

  const itemRows = items.map(item => {
    const nameCol = item.name.padEnd(15).substring(0, 15);
    const qtyCol = `${item.qty} x $${item.price.toFixed(2)}`.padEnd(18);
    const totalCol = `$${(item.qty * item.price).toFixed(2)}`.padStart(7);
    return `${nameCol} ${qtyCol} ${totalCol}`;
  }).join("\n");

  const footer = `
----------------------------------------
Subtotal:                      $${subtotal.toFixed(2)}
Tax (5%):                      $${tax.toFixed(2)}
Discount:                     -$${discount.toFixed(2)}
----------------------------------------
GRAND TOTAL:                   $${total.toFixed(2)}
========================================
       THANK YOU FOR SHOPPING!          
========================================
`;

  return `${header}\n${itemRows}\n${footer}`;
};
