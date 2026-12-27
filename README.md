# NicheTube

### How peak is your feed?

Ever wondered how niche your YouTube subscriptions are? Are you following the same creators as everyone else, or have you discovered some underrated channels?

NicheTube turns that idea into a pixel-art mountain-climbing experience. Connect your YouTube account, start your climb, and see how high you can go.

**The deeper your niche, the higher your peak.**

## How it works

NicheTube retrieves your subscriptions and channel statistics via the YouTube Data API. A channel's experimental score is calculated from its subscriber count on a logarithmic scale. Every tenfold increase in subscribers reduces the score by 20 points between 0 and 100. Channels with unavailable counts are excluded. The mean of eligible scores determines the climber's altitude on a virtual 10,000-metre mountain.

| Score | Rank |
| --- | --- |
| 0–19.9 | Base Camp |
| 20–39.9 | Casual Climber |
| 40–59.9 | Niche Explorer |
| 60–79.9 | Hidden Gem Hunter |
| 80–94.9 | Almost Peak |
| 95–100 | Absolute Peak |

## What I built

- A Vue 3 frontend with Vue single-file components and the Composition API.
- Nuxt/Nitro server routes for Google OAuth 2.0, protected sessions, token refresh and YouTube data retrieval.
- Paginated subscription requests and batched channel statistics.
- Logarithmic scoring, a popularity breakdown and the six most recent subscriptions.
- Animated SVG pixel-art and Web Audio sound effects.
- Three selectable demo profiles, with climb and replay controls.

## Built with

JavaScript, Vue.js (Vue 3), Nuxt, Node.js, Tailwind CSS, Google OAuth 2.0, YouTube Data API v3, SVG and Web Audio API.

## Running locally

Use Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

Visit http://localhost:3000. The demo works without Google credentials.

To connect a real account, copy `.env.example` to `.env.local` and supply your own credentials. If migrating the original Next.js project, your existing file works unchanged.

```env
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3000
```

The old NEXTAUTH_* variable names remain only for compatibility; this version does not depend on NextAuth. Keep the secret at least 32 characters long. Generate one using `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`.

Enable YouTube Data API v3 in Google Cloud, add your account as an OAuth test user if necessary, and configure the existing authorized redirect URI:

```text
http://localhost:3000/api/auth/callback/google
```

For the original typography, place your lawfully obtained Mirano font at `public/fonts/Mirano.ttf`. If the font is absent, the site uses a fallback font. The font is excluded from Git pending redistribution rights.

## Tests and production

```bash
npm test
npm run build
npm run start
```

## A little note

NicheTube is a personal local prototype, not an official YouTube product. The experimental score is a measure of the sizes of subscribed channels, not content quality or what you actually watch. Live derived scoring is subject to the applicable YouTube API developer policies. Confirm any required permission before publishing or making this feature available to others.

Built by Prakhar Saxena.
