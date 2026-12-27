const BASE_URL = "https://www.googleapis.com/youtube/v3";

export async function fetchYouTube(endpoint, params, accessToken) {
  const url = new URL(`${BASE_URL}/${endpoint}`);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error("YouTube API request failed.");
    error.status = response.status;
    throw error;
  }

  return data;
}

export async function getSubscriptions(accessToken) {
  const subscriptions = [];
  let pageToken = null;

  do {
    const params = {
      part: "snippet",
      mine: "true",
      maxResults: "50",
    };

    if (pageToken) {
      params.pageToken = pageToken;
    }

    const data = await fetchYouTube(
      "subscriptions",
      params,
      accessToken
    );

    subscriptions.push(
      ...(data.items || []).map((item) => ({
        channelId: item.snippet.resourceId.channelId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails?.default?.url,
        subscribedAt: item.snippet.publishedAt,
      }))
    );

    pageToken = data.nextPageToken || null;
  } while (pageToken);

  return subscriptions;
}
export async function getChannelStatistics(
  channelIds,
  accessToken
) {
  const channels = [];

  for (let i = 0; i < channelIds.length; i += 50) {
    const batch = channelIds.slice(i, i + 50);

    const data = await fetchYouTube(
      "channels",
      {
        part: "snippet,statistics",
        id: batch.join(","),
      },
      accessToken
    );

    channels.push(
      ...(data.items || []).map((item) => ({
        channelId: item.id,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails?.medium?.url,
        subscriberCount: item.statistics.hiddenSubscriberCount || item.statistics.subscriberCount == null
          ? null
          : Number(item.statistics.subscriberCount),
        viewCount: item.statistics.viewCount == null ? null : Number(item.statistics.viewCount),
        videoCount: item.statistics.videoCount == null ? null : Number(item.statistics.videoCount),
        hiddenSubscriberCount:
          item.statistics.hiddenSubscriberCount ?? false,
        createdAt: item.snippet.publishedAt,
      }))
    );
  }

  return channels;
}