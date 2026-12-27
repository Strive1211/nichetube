function createChannels(prefix, counts) {
  return counts.map((count, index) => ({
    title: `${prefix} ${index + 1}`,
    subscriberCount: count,
  }));
}

export const demoProfiles = {
  mainstream: {
    name: "Mainstream",
    description: "Following the biggest creators.",
    channels: createChannels("Popular Creator", [
      50000000, 25000000, 18000000,
      12000000, 8000000, 5000000,
      3000000, 2000000, 1500000,
      1000000, 800000, 500000,
    ]),
  },

  balanced: {
    name: "Balanced",
    description: "A mix of popular and independent creators.",
    channels: createChannels("Creator", [
      850, 4200, 12500,
      38000, 87000, 145000,
      480000, 920000, 2400000,
      18000000, 320, 1800,
    ]),
  },

  underground: {
    name: "Underground",
    description: "Discovering creators before everyone else.",
    channels: createChannels("Hidden Gem", [
      25, 48, 75,
      120, 180, 250,
      320, 450, 600,
      850, 1200, 1800,
    ]),
  },
};

export const demoChannels =
  demoProfiles.balanced.channels;
