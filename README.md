## Portfolio

This is my personal portfolio that I also use for learning new stuff like implementing API's such as the [Last.fm API](https://www.last.fm/api). 
I learned many new tricks that improve the users experience on the website as well as the performance.

### Preview

You can visit the website at any time [here](https://jqhxnn.vercel.app). I constantly try to improve my portfolio, so it is worth visiting it.

### Tech Stack

I built this portfolio with [Next.js](https://nextjs.org), using JSX for the frontend and JavaScript for the backend API routes.

### Contact form

The contact form forwards messages to a Discord webhook. Set this server-side environment variable in `.env.local` for local development and in your deployment environment:

```text
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/your-webhook-id/your-webhook-token
```

Keep the webhook URL secret: never use a `NEXT_PUBLIC_` prefix, commit it, or post it publicly. Anyone with the URL can send messages to its channel; revoke and replace the webhook if it is exposed. The endpoint only accepts standard Discord webhook URLs, disables mention notifications, limits and validates submitted fields, uses a hidden honeypot field to silently discard basic bot submissions, and does not log message contents. Avoid sending sensitive information through the form.

### Cloudflare KV

Create a KV namespace and add its ID to `wrangler.toml`:

```text
npx wrangler kv namespace create WAVE_KV
```

Set the generated namespace ID as `WAVE_KV.id`, keeping the binding name `WAVE_KV`. Then build and deploy with:

```text
npm run deploy
```

