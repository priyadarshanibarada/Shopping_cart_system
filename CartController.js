
const processPayment = (req, res) => {
  const { cartItems, shipping, totalAmount } = req.body;

  if (!cartItems || Object.keys(cartItems).length === 0) {
    return res.status(400).json({ success: false, message: 'Cart is empty' });
  }

  if (!shipping || !shipping.name || !shipping.address || !shipping.city || !shipping.state || !shipping.zip) {
    return res.status(400).json({ success: false, message: 'Shipping info missing' });
  }

  if (!totalAmount || totalAmount <= 0) {
    return res.status(400).json({ success: false, message: 'Invalid total amount' });
  }

  // Dummy payment simulation
  console.log('Payment request received:', { cartItems, shipping, totalAmount });

  return res.status(200).json({
    success: true,
    message: `Payment of $${totalAmount} processed successfully`,
  });
};

module.exports = { processPayment };
