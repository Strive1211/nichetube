import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import { refreshAccessToken } from "@/lib/auth";
import {
  getSubscriptions,
  getChannelStatistics,
} from "@/lib/youtube";

export async function GET(request) {
  let token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.accessToken) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  if (
    !token.expiresAt ||
    Date.now() >= (token.expiresAt - 60) * 1000
  ) {
    token = await refreshAccessToken(token);
  }

  if (token.error) {
    return NextResponse.json(
      { error: "Session expired. Please sign in again." },
      { status: 401 }
    );
  }

  try {
    const subscriptions = await getSubscriptions(
      token.accessToken
    );

    const channelIds = [
      ...new Set(subscriptions.map((s) => s.channelId)),
    ];

    const statistics = await getChannelStatistics(
      channelIds,
      token.accessToken
    );

    const statisticsMap = new Map(
      statistics.map((channel) => [
        channel.channelId,
        channel,
      ])
    );

    const channels = subscriptions.map((subscription) => ({
      ...subscription,
      ...(statisticsMap.get(subscription.channelId) || {
        subscriberCount: null,
        viewCount: null,
        videoCount: null,
        unavailable: true,
      }),
    }));

    return NextResponse.json(
      {
        totalSubscriptions: subscriptions.length,
        channels,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error("YouTube API error:", error.message);

    return NextResponse.json(
      { error: "Failed to retrieve channel statistics." },
      { status: 500 }
    );
  }
}