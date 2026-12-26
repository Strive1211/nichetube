# NicheTube

### How peak is your feed?

Ever wondered how niche your YouTube subscriptions are?
Are you following the same creators as everyone else,
or have you discovered some genuinely underrated channels?

NicheTube is a little project I built to explore that idea
through a pixel-art mountain-climbing experience.

Connect your YouTube account, start your climb and see
how high you can go. The more niche your subscriptions,
the closer you get to the summit.

**The deeper your niche, the higher your peak.**

## How it works

NicheTube retrieves your YouTube subscriptions and their
channel statistics. Each channel is assigned an experimental
nicheness score based on its subscriber count, using a
logarithmic scale.

Your overall score determines how high your climber
travels up a 10,000-metre mountain.

The dashboard also shows your subscription breakdown,
recently subscribed channels and your climbing rank.

## Climbing ranks

| Score | Rank |
| --- | --- |
| 0–19.9 | Base Camp |
| 20–39.9 | Casual Climber |
| 40–59.9 | Niche Explorer |
| 60–79.9 | Hidden Gem Hunter |
| 80–94.9 | Almost Peak |
| 95–100 | Absolute Peak |

## What I built

- Google sign-in with OAuth 2.0 and NextAuth.js
- YouTube API integration with pagination and batch requests
- A logarithmic scoring algorithm
- An animated pixel-art mountain and climber using SVG
- Sound effects generated using the Web Audio API
- A responsive dashboard with animated statistics
- Three demo profiles for exploring different climbing outcomes
- Protected routes, token refresh and API error handling

## Built with

- JavaScript
- React and Next.js
- Node.js
- Tailwind CSS
- NextAuth.js
- YouTube Data API v3
- SVG and Web Audio API

## Running locally

Clone the repository and install the dependencies:

```bash
git clone https://github.com/Strive1211/nichetube.git
cd nichetube
npm install
```

To connect a YouTube account, you'll need Google OAuth
credentials and the YouTube Data API enabled in Google
Cloud Console.

Create a `.env.local` file:

```env
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3000
```

Add the following authorized redirect URI to your
Google OAuth client:

```
http://localhost:3000/api/auth/callback/google
```

Start the application:

```bash
npm run dev
```

Visit http://localhost:3000.

You can also explore the demo mode without connecting
a YouTube account.

## Demo

Video demonstration coming soon!

## A little note

NicheTube is a personal project, not an official YouTube
product. The score is experimental and isn't a measure
of how good or bad your taste in content is.

The project is currently a local prototype, and live
scoring is subject to YouTube's API developer policies.

Built by Prakhar Saxena.