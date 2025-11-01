import { RequestHandler } from "express";
import { getstripeWebhookSecret } from "../utils/get-stripe-webhook-secret";
import { getConstructEvent } from "../libs/stripe";

export const stripe: RequestHandler = async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    const webhookKey = getstripeWebhookSecret();
    const rawBody = req.body;

    const event = await getConstructEvent(rawBody, sig, webhookKey);
    if (event) {
        console.log('Evento:', event.type);
    } else {
        console.log('sem evento');
    }
    res.json({ error: null });
};