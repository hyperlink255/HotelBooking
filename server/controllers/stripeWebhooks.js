import Stripe from 'stripe';
import Booking from '../models/bookingModel.js';

const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);

export const stripeWebhooks = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
  
    event = stripeInstance.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    return res.status(401).send(`Webhook Error: ${error.message}`);
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const paymentIntentId = paymentIntent.id;

    const sessionList = await stripeInstance.checkout.sessions.list({
      payment_intent: paymentIntentId,
    });

    if (!sessionList.data.length) {
      return res.status(400).json({ error: 'No session found for paymentIntent' });
    }

    const { bookingId } = sessionList.data[0].metadata;

    await Booking.findByIdAndUpdate(bookingId, {
      isPaid: true,
      paymentMethod: 'Stripe',
    });
  } else {
    console.log('Unhandled event type:', event.type);
  }

  res.json({ received: true });
};
