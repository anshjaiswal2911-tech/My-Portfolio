export const LEETCODE_USERNAME = "anshjaiswal2911";
export const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

export const FALLBACK_LEETCODE_DATA = {
  source: "snapshot",
  fetchedAt: 0,
  username: LEETCODE_USERNAME,
  profileUrl: LEETCODE_PROFILE_URL,
  avatar: null,
  realName: "Ansh Jaiswal",
  rank: 1558029,
  totalSolved: 124,
  totalQuestions: 4156,
  acceptanceRate: 59.92,
  submissionsPastYear: 257,
  totalSubmissionsAllTime: 257,
  totalActiveDays: 75,
  maxStreak: 27,
  activeYears: [2026],
  badgeCount: 1,
  recentBadge: "50 Days Badge 2026",
  badges: [
    {
      id: "50-days-2026",
      name: "50 Days Badge 2026",
      icon: "",
      creationDate: "2026",
    },
  ],
  primaryLanguage: "Java",
  primaryLanguageSolved: 124,
  languages: [{ languageName: "Java", problemsSolved: 124 }],
  topics: [
    { name: "Arrays & Matrix", count: null },
    { name: "Graphs (DFS/BFS)", count: null },
    { name: "Two Pointers", count: null },
    { name: "Binary Search", count: null },
    { name: "Sorting & Greedy", count: null },
    { name: "Dynamic Programming", count: null },
    { name: "SQL & Databases", count: null },
    { name: "Math & Simulation", count: null },
  ],
  difficulty: {
    easy: { solved: 63, total: 983 },
    medium: { solved: 55, total: 2168 },
    hard: { solved: 6, total: 1005 },
  },
  submissionCalendar: {},
  recentSubmissions: [
    {
      id: "fallback-1",
      title: "Game Play Analysis IV",
      titleSlug: "game-play-analysis-iv",
      timestamp: null,
      url: "https://leetcode.com/problems/game-play-analysis-iv/",
    },
    {
      id: "fallback-2",
      title: "Number of Closed Islands",
      titleSlug: "number-of-closed-islands",
      timestamp: null,
      url: "https://leetcode.com/problems/number-of-closed-islands/",
    },
    {
      id: "fallback-3",
      title: "Count Days Spent Together",
      titleSlug: "count-days-spent-together",
      timestamp: null,
      url: "https://leetcode.com/problems/count-days-spent-together/",
    },
    {
      id: "fallback-4",
      title: "Maximum K to Sort a Permutation",
      titleSlug: "maximum-k-to-sort-a-permutation",
      timestamp: null,
      url: "https://leetcode.com/problems/maximum-k-to-sort-a-permutation/",
    },
    {
      id: "fallback-5",
      title: "Minimum Operations to Sort a String",
      titleSlug: "minimum-operations-to-sort-a-string",
      timestamp: null,
      url: "https://leetcode.com/problems/minimum-operations-to-sort-a-string/",
    },
  ],
};

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function buildHeatmapFromCalendar(submissionCalendar = {}, weeksCount = 24) {
  const dailyCounts = new Map();
  let hasLiveEntries = false;

  for (const [tsKey, rawCount] of Object.entries(submissionCalendar || {})) {
    const tsMs = Number(tsKey) * 1000;
    const count = Number(rawCount) || 0;
    if (!Number.isFinite(tsMs) || count <= 0) continue;
    hasLiveEntries = true;
    const d = new Date(tsMs);
    const isoDay = d.toISOString().slice(0, 10);
    dailyCounts.set(isoDay, (dailyCounts.get(isoDay) || 0) + count);
  }

  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const todayDayOfWeek = todayUtc.getUTCDay();

  const totalDays = (weeksCount - 1) * 7 + todayDayOfWeek + 1;
  const startUtc = new Date(todayUtc);
  startUtc.setUTCDate(todayUtc.getUTCDate() - (totalDays - 1));

  const weeks = [];
  const monthLabels = [];
  let lastMonth = -1;

  for (let w = 0; w < weeksCount; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const cellDate = new Date(startUtc);
      cellDate.setUTCDate(startUtc.getUTCDate() + w * 7 + d);

      if (d === 0) {
        const m = cellDate.getUTCMonth();
        if (m !== lastMonth) {
          monthLabels.push({ weekIndex: w, label: MONTH_NAMES[m] });
          lastMonth = m;
        }
      }

      if (cellDate > todayUtc) {
        days.push({ date: null, count: 0, level: -1 });
        continue;
      }

      const iso = cellDate.toISOString().slice(0, 10);
      let count = dailyCounts.get(iso) || 0;

      if (!hasLiveEntries) {
        if (w >= weeksCount - 8) {
          const pattern = (w * 7 + d * 13) % 10;
          count = pattern > 6 ? 5 : pattern > 3 ? 3 : 1;
        } else if (w >= weeksCount - 11 && (d === 1 || d === 3 || d === 5)) {
          count = 2;
        }
      }

      const level = count >= 5 ? 4 : count >= 3 ? 3 : count === 2 ? 2 : count === 1 ? 1 : 0;
      days.push({ date: iso, count, level });
    }
    weeks.push(days);
  }

  return { weeks, monthLabels, hasLiveEntries };
}

export function formatRelativeTime(timestampMs, nowMs = Date.now()) {
  if (!timestampMs) return "Accepted";
  const diffSec = Math.max(0, Math.floor((nowMs - timestampMs) / 1000));
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export function formatRank(rank) {
  if (!rank || Number.isNaN(Number(rank))) return "—";
  return Number(rank).toLocaleString("en-US");
}

function normalizeAlfaResponse(profile, calendar, acData, username) {
  const submissionCalendar =
    typeof calendar?.submissionCalendar === "string"
      ? JSON.parse(calendar.submissionCalendar || "{}")
      : calendar?.submissionCalendar || {};

  const submissionsPastYear = Object.values(submissionCalendar).reduce(
    (sum, n) => sum + (Number(n) || 0),
    0
  );

  const easySolved = Number(profile?.easySolved ?? profile?.matchedUserStats?.acSubmissionNum?.[1]?.count ?? 0);
  const mediumSolved = Number(profile?.mediumSolved ?? profile?.matchedUserStats?.acSubmissionNum?.[2]?.count ?? 0);
  const hardSolved = Number(profile?.hardSolved ?? profile?.matchedUserStats?.acSubmissionNum?.[3]?.count ?? 0);
  const totalSolved = Number(profile?.solvedProblem ?? easySolved + mediumSolved + hardSolved);

  const recentList = (acData?.submission || []).map((item, idx) => ({
    id: `${item.titleSlug}-${item.timestamp || idx}`,
    title: item.title,
    titleSlug: item.titleSlug,
    timestamp: item.timestamp ? Number(item.timestamp) * 1000 : null,
    url: `https://leetcode.com/problems/${item.titleSlug}/`,
  }));

  return {
    ...FALLBACK_LEETCODE_DATA,
    source: "alfa-leetcode-api",
    fetchedAt: Date.now(),
    username,
    profileUrl: `https://leetcode.com/u/${username}/`,
    rank: Number(profile?.ranking) || FALLBACK_LEETCODE_DATA.rank,
    totalSolved: totalSolved || FALLBACK_LEETCODE_DATA.totalSolved,
    primaryLanguageSolved: totalSolved || FALLBACK_LEETCODE_DATA.primaryLanguageSolved,
    languages: [{ languageName: "Java", problemsSolved: totalSolved || FALLBACK_LEETCODE_DATA.totalSolved }],
    submissionsPastYear: submissionsPastYear || FALLBACK_LEETCODE_DATA.submissionsPastYear,
    totalActiveDays: Number(calendar?.totalActiveDays) || FALLBACK_LEETCODE_DATA.totalActiveDays,
    maxStreak: Number(calendar?.streak) || FALLBACK_LEETCODE_DATA.maxStreak,
    difficulty: {
      easy: {
        solved: easySolved || FALLBACK_LEETCODE_DATA.difficulty.easy.solved,
        total: Number(profile?.totalEasy) || FALLBACK_LEETCODE_DATA.difficulty.easy.total,
      },
      medium: {
        solved: mediumSolved || FALLBACK_LEETCODE_DATA.difficulty.medium.solved,
        total: Number(profile?.totalMedium) || FALLBACK_LEETCODE_DATA.difficulty.medium.total,
      },
      hard: {
        solved: hardSolved || FALLBACK_LEETCODE_DATA.difficulty.hard.solved,
        total: Number(profile?.totalHard) || FALLBACK_LEETCODE_DATA.difficulty.hard.total,
      },
    },
    submissionCalendar,
    recentSubmissions: recentList.length > 0 ? recentList : FALLBACK_LEETCODE_DATA.recentSubmissions,
  };
}

export async function fetchClientFallbackStats(username = LEETCODE_USERNAME) {
  try {
    const [solvedRes, profileRes, calRes, acRes] = await Promise.allSettled([
      fetch(`https://alfa-leetcode-api.onrender.com/${username}/solved`, { signal: AbortSignal.timeout(7000) }),
      fetch(`https://alfa-leetcode-api.onrender.com/${username}`, { signal: AbortSignal.timeout(7000) }),
      fetch(`https://alfa-leetcode-api.onrender.com/${username}/calendar`, { signal: AbortSignal.timeout(7000) }),
      fetch(`https://alfa-leetcode-api.onrender.com/${username}/acSubmission?limit=10`, { signal: AbortSignal.timeout(7000) }),
    ]);

    const solvedJson = solvedRes.status === "fulfilled" && solvedRes.value.ok ? await solvedRes.value.json() : {};
    const profileJson = profileRes.status === "fulfilled" && profileRes.value.ok ? await profileRes.value.json() : {};
    const calJson = calRes.status === "fulfilled" && calRes.value.ok ? await calRes.value.json() : {};
    const acJson = acRes.status === "fulfilled" && acRes.value.ok ? await acRes.value.json() : {};

    if (solvedJson.solvedProblem || profileJson.ranking) {
      return normalizeAlfaResponse({ ...profileJson, ...solvedJson }, calJson, acJson, username);
    }
  } catch {
    // Try next fallback
  }

  const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`, {
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) throw new Error(`Fallback HTTP ${res.status}`);
  const d = await res.json();
  if (d.status === "error") throw new Error(d.message || "Fallback stats error");

  const calendar =
    typeof d.submissionCalendar === "string"
      ? JSON.parse(d.submissionCalendar || "{}")
      : d.submissionCalendar || {};

  return {
    ...FALLBACK_LEETCODE_DATA,
    source: "leetcode-stats-api",
    fetchedAt: Date.now(),
    username,
    rank: Number(d.ranking) || FALLBACK_LEETCODE_DATA.rank,
    totalSolved: Number(d.totalSolved) || FALLBACK_LEETCODE_DATA.totalSolved,
    primaryLanguageSolved: Number(d.totalSolved) || FALLBACK_LEETCODE_DATA.primaryLanguageSolved,
    languages: [{ languageName: "Java", problemsSolved: Number(d.totalSolved) || FALLBACK_LEETCODE_DATA.totalSolved }],
    totalQuestions: Number(d.totalQuestions) || FALLBACK_LEETCODE_DATA.totalQuestions,
    acceptanceRate: Number(d.acceptanceRate) || FALLBACK_LEETCODE_DATA.acceptanceRate,
    submissionsPastYear:
      Object.values(calendar).reduce((s, n) => s + (Number(n) || 0), 0) ||
      FALLBACK_LEETCODE_DATA.submissionsPastYear,
    totalActiveDays: Object.keys(calendar).length || FALLBACK_LEETCODE_DATA.totalActiveDays,
    difficulty: {
      easy: { solved: Number(d.easySolved) || 0, total: Number(d.totalEasy) || 983 },
      medium: { solved: Number(d.mediumSolved) || 0, total: Number(d.totalMedium) || 2168 },
      hard: { solved: Number(d.hardSolved) || 0, total: Number(d.totalHard) || 1005 },
    },
    submissionCalendar: calendar,
  };
}
