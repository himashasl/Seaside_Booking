const express = require('express');
const router = express.Router();
const stripe = require('stripe')('sk_test_YOUR_SECRET_KEY'); // Replace with your secret key

router.post('/create-checkout-session', async (req, res) => {
  const { amount } = req.body; // Amount comes from frontend (in LKR)

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'lkr',
          product_data: { name: 'Adventure Booking' },
          unit_amount: amount * 100, // Stripe expects amount in cents
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: 'http://localhost:3000/payment-success',
      cancel_url: 'http://localhost:3000/payment-cancel',
    });

    res.json({ id: session.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong creating session' });
  }
});

module.exports = router;
