export async function GET() {
  const apiKey = process.env.LASTFM_API_KEY;
  const username = process.env.LASTFM_USERNAME;

  if (!apiKey || !username) {
    console.error("Missing LASTFM_API_KEY or LASTFM_USERNAME");
    return Response.json(null);
  }

  try {
    const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${encodeURIComponent(username)}&api_key=${encodeURIComponent(apiKey)}&format=json&limit=1`;
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Portfolio (https://jqhxnn.me)",
      },
    });

    if (!res.ok) {
      console.error("Last.fm API error:", res.status, await res.text());
      return Response.json(null);
    }

    const data = await res.json();
    const rawTracks = data.recenttracks?.track;
    const tracks = Array.isArray(rawTracks) ? rawTracks : rawTracks ? [rawTracks] : [];

    if (tracks.length === 0) {
      return Response.json(null);
    }

    return Response.json(tracks[0], {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
      },
    });
  } catch (err) {
    console.error("Last.fm fetch failed:", err);
    return Response.json(null);
  }
}
