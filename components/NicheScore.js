function getClassification(score) {
  if (score >= 80) {
    return {
      title: "The Underground Hunter",
      description:
        "You discover creators long before they become popular.",
    };
  }

  if (score >= 60) {
    return {
      title: "The Hidden Gem Collector",
      description:
        "You gravitate toward smaller, lesser-known creators.",
    };
  }

  if (score >= 40) {
    return {
      title: "The Curious Explorer",
      description:
        "You enjoy a mix of popular creators and lesser-known channels.",
    };
  }

  if (score >= 20) {
    return {
      title: "The Mainstream Wanderer",
      description:
        "You mostly follow established creators with occasional niche discoveries.",
    };
  }

  return {
    title: "The Trend Follower",
    description:
      "You enjoy some of the biggest creators on the platform.",
  };
}

export default function NicheScore({ score }) {
  if (score == null) {
    return <p>No score available.</p>;
  }

  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);
  const classification = getClassification(score);

  return (
    <div className="flex flex-col items-center rounded-2xl bg-zinc-900 p-8 text-center">
      <p className="text-sm font-semibold tracking-widest text-zinc-400">
        YOUR NICHENESS SCORE
      </p>

      <svg
        viewBox="0 0 220 220"
        className="my-4 w-56"
        role="img"
        aria-label={`Nicheness score: ${score} out of 100`}
      >
        <circle
          cx="110"
          cy="110"
          r={radius}
          fill="none"
          stroke="#27272a"
          strokeWidth="13"
        />

        <circle
          cx="110"
          cy="110"
          r={radius}
          fill="none"
          stroke="#ef4444"
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 110 110)"
        />

        <text
          x="110"
          y="113"
          textAnchor="middle"
          fill="white"
          fontSize="48"
          fontWeight="bold"
        >
          {score.toFixed(1)}
        </text>

        <text
          x="110"
          y="137"
          textAnchor="middle"
          fill="#a1a1aa"
          fontSize="13"
        >
          OUT OF 100
        </text>
      </svg>

      <h2 className="text-2xl font-bold">
        {classification.title}
      </h2>

      <p className="mt-3 max-w-sm text-sm text-zinc-400">
        {classification.description}
      </p>
    </div>
  );
}