# EstateVoxa Landing

Marketing landing page for [EstateVoxa CRM](../RealEstateCrm) — a separate site from the CRM application.

## What this is

A standalone Next.js site where visitors can:

- Learn about EstateVoxa CRM features
- See how the product works
- View pricing plans
- Click through to sign up or log in on the CRM app

## Setup

```bash
cd estateflow-landing
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) (or the port shown in your terminal).

## Environment

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CRM_URL` | Base URL of the CRM app (login/signup links). Default: `http://localhost:3000` |

Example for production:

```env
NEXT_PUBLIC_CRM_URL=https://app.estatevoxa.com
```

## Running alongside the CRM

1. Start the CRM: `cd ../RealEstateCrm && npm run dev` (port 3000)
2. Start this site: `npm run dev -- -p 3001`

## Deploy

Deploy this repo independently to Vercel, Netlify, or any static/Node host. Set `NEXT_PUBLIC_CRM_URL` to your production CRM URL.

## License

MIT
# EstateVoxa
