// Generate dynamic unique SKU sequences
exports.generateSKU = (productName, categoryName) => {
  const pName = productName.substring(0, 3).toUpperCase();
  const cName = categoryName ? categoryName.substring(0, 2).toUpperCase() : "GP";
  const uniqueCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  
  return `${cName}-${pName}-${uniqueCode}`;
};

// Generate dynamic unique Barcode numbers
exports.generateBarcode = () => {
  // Simulates standard 12-digit UPC Barcodes streams
  return Math.floor(100000000000 + Math.random() * 900000000000).toString();
};
