export const getstripeWebhookSecret = () => {
    return process.env.STRIPE_WEBHOOK_SECRET || '';
}