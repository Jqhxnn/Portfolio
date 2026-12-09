export async function GET() {
  const username = process.env.LISTENBRAINZ_USERNAME;

  if (!username) {
    return Response.json(null);
  }

  const headers = {
    "User-Agent": "Portfolio (https://jqhxnn.me)",
  };

  try {
    const encodedUser = encodeURIComponent(username);

    const nowPlayingRes = await fetch(
      `https://listenbrainz.org{encodedUser}/playing-now`,
      { headers }
    );

    if (nowPlayingRes.ok) {
      const nowPlayingData = await nowPlayingRes.json();
      const current = nowPlayingData.payload?.listens?.[0];

      if (current?.track_metadata) {
        return Response.json(formatTrack(current.track_metadata, true), {
          headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=15" },
        });
      }
    }

    const recentRes = await fetch(
      `https://listenbrainz.org{encodedUser}/listens?count=1`,
      { headers }
    );

    if (!recentRes.ok) {
      return Response.json(null);
    }

    const recentData = await recentRes.json();
    const latest = recentData.payload?.listens?.[0];

    if (!latest?.track_metadata) {
      return Response.json(null);
    }

    return Response.json(formatTrack(latest.track_metadata, false), {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30" },
    });
  } catch {
    return Response.json(null);
  }
}

function formatTrack(meta, isPlaying) {
  const trackName = meta.track_name || "Unknown Track";
  const artistName = meta.artist_name || "Unknown Artist";
  const releaseMbid = meta.mbid_mapping?.release_mbid || meta.additional_info?.release_mbid;
  const coverUrl = releaseMbid
    ? `https://coverartarchive.org{releaseMbid}/front-250`
    : "";
  const searchQuery = encodeURIComponent(`${artistName} ${trackName}`);

  return {
    name: trackName,
    artist: { "#text": artistName },
    album: { "#text": meta.release_name || "" },
    url: `https://listenbrainz.org{searchQuery}&search_type=recording`,
    image: [
      { "#text": coverUrl, size: "small" },
      { "#text": coverUrl, size: "medium" },
      { "#text": coverUrl, size: "large" },
      { "#text": coverUrl, size: "extralarge" },
    ],
    ...(isPlaying ? { "@attr": { nowplaying: "true" } } : {}),
  };
}
