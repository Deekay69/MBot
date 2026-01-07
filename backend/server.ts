
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { handleWebhook, verifyWebhook } from './webhook';
import { logger } from './logger';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Middleware to inject trace ID
app.use((req, res, next) => {
  req.headers['x-trace-id'] = uuidv4();
  next();
});

// WhatsApp Webhook Endpoints
app.get('/webhook', verifyWebhook);
app.post('/webhook', handleWebhook);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', traceId: req.headers['x-trace-id'] });
});

app.listen(PORT, () => {
  logger.info(`MtaaBot Backend running on port ${PORT}`);
});
