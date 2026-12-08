## Portfolio

This is my personal portfolio that I also use for learning new stuff like implementing API's such as the [Last.fm API](https://www.last.fm/api). 
I learned many new tricks that improve the users experience on the website as well as the performance.

### Preview

You can visit the website at any time [here](https://jqhxnn.vercel.app). I constantly try to improve my portfolio, so it is worth visiting it.

### Tech Stack

I built this portfolio with [Next.js](https://nextjs.org), using JSX for the frontend and JavaScript for the backend API routes. It runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/) through [OpenNext](https://opennext.js.org/cloudflare).

### Environment variables

Server-side routes read configuration from Cloudflare Worker bindings. For local development, create a `.dev.vars` file in the project root:

```text
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/your-webhook-id/your-webhook-token
LASTFM_API_KEY=your-lastfm-api-key
LASTFM_USERNAME=your-lastfm-username
```

For production, add `DISCORD_WEBHOOK_URL` and `LASTFM_API_KEY` as Worker secrets with `npx wrangler secret put DISCORD_WEBHOOK_URL` and `npx wrangler secret put LASTFM_API_KEY`. Add `LASTFM_USERNAME` as a Worker variable in the Cloudflare dashboard or Wrangler configuration. `.dev.vars` is local-only and ignored by Git; `.env.local` does not provide these Worker bindings.

Run `npm run preview` to build and preview the Worker locally, or `npm run deploy` to deploy it. For Cloudflare Workers Builds, set the build command to `npx opennextjs-cloudflare build` and the deploy command to `npx opennextjs-cloudflare deploy`. A plain `next build` creates `.next` but not the `.open-next` Worker bundle required for deployment. The Worker is named `portfolio` in `wrangler.jsonc`; if your existing Worker uses another name, update both its `name` and the `WORKER_SELF_REFERENCE` service name to match.

Keep the webhook URL and API key secret: never use a `NEXT_PUBLIC_` prefix, commit them, or post them publicly. Anyone with the webhook URL can send messages to its channel; revoke and replace the webhook if it is exposed. The contact endpoint only accepts standard Discord webhook URLs, disables mention notifications, limits and validates submitted fields, uses a hidden honeypot field to silently discard basic bot submissions, and does not log message contents. Avoid sending sensitive information through the form.
