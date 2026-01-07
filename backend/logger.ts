
import pino from 'pino';

// In production, you would pipe this to Grafana Loki via a transport or sidecar
export const logger = pino({
  level: 'info',
  base: { service: 'mtaabot-backend' },
  timestamp: pino.stdTimeFunctions.isoTime,
});
