
# MtaaBot: Hyper-localized WhatsApp AI for Kenyan SMEs

## 1. Prerequisites
- [Neon.tech](https://neon.tech) account (Free Postgres)
- [Meta for Developers](https://developers.facebook.com) account (WhatsApp Cloud API)
- [Google AI Studio](https://aistudio.google.com) API Key
- [Cyclic.sh](https://cyclic.sh) account (Free Node hosting)

## 2. Database Setup
1. Create a new project in Neon.
2. Run the SQL in `sql/schema.sql`.
3. Copy the `DATABASE_URL`.

## 3. WhatsApp Setup
1. Create a WhatsApp Business App on Meta Developers.
2. Get your `Phone Number ID` and `System User Access Token`.
3. Set a `VERIFY_TOKEN` (e.g., `mtaa_2024_secret`).

## 4. Backend Deployment (Cyclic)
1. Fork this repo or upload `backend/` files.
2. Set Environment Variables:
   - `DATABASE_URL`: From Neon
   - `API_KEY`: From Google AI Studio
   - `WHATSAPP_TOKEN`: From Meta
   - `VERIFY_TOKEN`: Same as step 3.3
3. Deploy. Copy your URL (e.g., `https://my-app.cyclic.app`).

## 5. Webhook Configuration
1. Back in Meta Developers Dashboard -> WhatsApp -> Configuration.
2. Callback URL: `https://my-app.cyclic.app/webhook`.
3. Verify Token: `mtaa_2024_secret`.
4. Subscribe to `messages`.

## 6. Frontend Deployment (Cloudflare Pages)
1. Connect GitHub.
2. Build Settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Output directory: `dist`
3. Deploy.

## 7. Observability
- **Logs**: In Cyclic dashboard, check logs. For Grafana, use the Pino Loki transport.
- **Errors**: Integrate GlitchTip by initializing the Sentry SDK pointing to your GlitchTip DSN.
