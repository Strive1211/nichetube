export function calculateChannelScore(subscriberCount) {
  if (
    !Number.isFinite(subscriberCount) ||
    subscriberCount < 0
  ) {
    return null;
  }

  const score =
    100 - 20 * Math.log10(
      Math.max(subscriberCount, 100) / 100
    );

  return Math.max(0, Math.min(100, score));
}

export function calculateNicheness(channels) {
  const scores = channels
    .map(channel =>
      calculateChannelScore(channel.subscriberCount)
    )
    .filter(score => score !== null);

  if (scores.length === 0) {
    return null;
  }

  const average =
    scores.reduce((sum, score) => sum + score, 0) /
    scores.length;

  return Math.round(average * 10) / 10;
}
