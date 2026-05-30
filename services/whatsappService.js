// A mock whatsapp alert reminder dispatching class
exports.sendUdhaarReminder = async (phone, customerName, amount) => {
  const cleanedPhone = phone.replace(/\s+/g, "");
  const textMessage = `Dear ${customerName}, this is a friendly reminder that your pending balance at our shop is $${amount.toFixed(2)}. Kindly clear it at your earliest. Thank you!`;

  console.log(`[WhatsApp Mock Dispatcher] Sending Udhaar alert to ${cleanedPhone}:`);
  console.log(`[Text]: "${textMessage}"`);

  // Return resolved promise representing successful send out
  return {
    success: true,
    recipient: cleanedPhone,
    messageSent: textMessage,
    timestamp: new Date(),
  };
};
