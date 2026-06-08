function computeInvoice(amount) {
  const taxRate = 0.18; // Declare the missing variable
  const tax = amount * taxRate;
  return amount + tax;
}

console.log("Calculating billing invoice...");
computeInvoice(1250);
