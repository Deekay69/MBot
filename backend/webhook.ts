
import { Request, Response } from 'express';
import { logger } from './logger';
import { generateAIResponse } from './gemini';
import axios from 'axios';
import { db } from './db';

const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

export const verifyWebhook = (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      logger.info('Webhook Verified Successfully');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  }
};

export const handleWebhook = async (req: Request, res: Response) => {
  const startTime = Date.now();
  const traceId = req.headers['x-trace-id'] as string;

  // 1. Immediate 200 OK for WhatsApp
  res.status(200).send('EVENT_RECEIVED');

  try {
    const body = req.body;
    if (body.object === 'whatsapp_business_account') {
      const entry = body.entry?.[0];
      const change = entry?.changes?.[0];
      const value = change?.value;
      const message = value?.messages?.[0];

      if (message?.type === 'text') {
        const from = message.from;
        const text = message.text.body;
        const businessPhoneNumberId = value.metadata.display_phone_number;

        logger.info({ 
          traceId, 
          from, 
          text, 
          action: 'message_received' 
        });

        // 2. Simple Keyword RAG from DB
        const products = await db.query(
          "SELECT * FROM products WHERE to_tsvector('english', name || ' ' || description) @@ plainto_tsquery('english', $1) LIMIT 3",
          [text]
        );

        // 3. Get AI Response
        const aiResponse = await generateAIResponse(text, products.rows);

        // 4. Send back via WhatsApp Cloud API
        await axios.post(
          `https://graph.facebook.com/v17.0/${value.metadata.phone_number_id}/messages`,
          {
            messaging_product: 'whatsapp',
            to: from,
            type: 'text',
            text: { body: aiResponse.text },
          },
          { headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` } }
        );

        const latency = Date.now() - startTime;
        
        // 5. Async log to DB for auditing
        await db.query(
          'INSERT INTO messages (sender_number, text, response, language, trace_id, latency_ms) VALUES ($1, $2, $3, $4, $5, $6)',
          [from, text, aiResponse.text, aiResponse.language, traceId, latency]
        );

        logger.info({ 
          traceId, 
          latency, 
          action: 'response_sent' 
        });
      }
    }
  } catch (error: any) {
    logger.error({ 
      traceId, 
      error: error.message, 
      stack: error.stack,
      action: 'webhook_failure' 
    });
    // GlitchTip integration would happen here
  }
};
