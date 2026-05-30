const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY || "sk_test_mock_stripe_secret_key");

exports.createCheckoutSession = async (priceId, shopId) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "subscription",
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/settings?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/settings`,
    metadata: {
      shopId,
    },
  });

  return {
    id: session.id,
    url: session.url,
  };
};

exports.verifyWebhookSignature = (body, signature, webhookSecret) => {
  return stripe.webhooks.constructEvent(body, signature, webhookSecret);
};
