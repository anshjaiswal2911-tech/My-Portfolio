const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{1,30}$/;

const PRIMARY_QUERY = `
  query getUserLivePortfolioData($username: String!, $limit: Int!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
        userAvatar
        realName
      }
      badges {
        id
        displayName
        icon
        creationDate
      }
      activeBadge {
        id
        displayName
        icon
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      languageProblemCount {
        languageName
        problemsSolved
      }
      tagProblemCounts {
        advanced {
          tagName
          tagSlug
          problemsSolved
        }
        intermediate {
          tagName
          tagSlug
          problemsSolved
        }
        fundamental {
          tagName
          tagSlug
          problemsSolved
        }
      }
      userCalendar {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    recentAcSubmissionList(username: $username, limit: $limit) {
      id
      title
      titleSlug
      timestamp
    }
  }
`;

const MINIMAL_QUERY = `
  query getUserMinimalData($username: String!, $limit: Int!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
        userAvatar
        realName
      }
      badges {
        id
        displayName
        icon
        creationDate
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      userCalendar {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    recentAcSubmissionList(username: $username, limit: $limit) {
      id
      title
      titleSlug
      timestamp
    }
  }
`;

function parseSubmissionCalendar(raw) {
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function sumCalendarSubmissions(calendarMap) {
  return Object.values(calendarMap).reduce((sum, val) => sum + (Number(val) || 0), 0);
}

function pickStat(list, difficulty) {
  return (list || []).find((item) => item.difficulty === difficulty) || { count: 0, submissions: 0 };
}

function normalizeGraphQLPayload(data, username) {
  const user = data?.matchedUser;
  if (!user) return null;

  const allQuestions = data.allQuestionsCount || [];
  const totalQuestions = pickStat(allQuestions, "All").count || 3800;
  const easyTotal = pickStat(allQuestions, "Easy").count || 900;
  const mediumTotal = pickStat(allQuestions, "Medium").count || 2000;
  const hardTotal = pickStat(allQuestions, "Hard").count || 900;

  const acStats = user.submitStatsGlobal?.acSubmissionNum || [];
  const totalStats = user.submitStatsGlobal?.totalSubmissionNum || [];

  const allAc = pickStat(acStats, "All");
  const easyAc = pickStat(acStats, "Easy");
  const mediumAc = pickStat(acStats, "Medium");
  const hardAc = pickStat(acStats, "Hard");
  const allTotalSubs = pickStat(totalStats, "All");

  const acceptanceRate =
    allTotalSubs.submissions > 0
      ? Number(((allAc.submissions / allTotalSubs.submissions) * 100).toFixed(2))
      : 0;

  const submissionCalendar = parseSubmissionCalendar(user.userCalendar?.submissionCalendar);
  const submissionsPastYear = sumCalendarSubmissions(submissionCalendar) || allTotalSubs.submissions || 0;

  const languages = [...(user.languageProblemCount || [])]
    .filter((l) => l.problemsSolved > 0)
    .sort((a, b) => b.problemsSolved - a.problemsSolved);

  const tagGroups = user.tagProblemCounts || {};
  const mergedTags = [
    ...(tagGroups.advanced || []),
    ...(tagGroups.intermediate || []),
    ...(tagGroups.fundamental || []),
  ];
  const tagMap = new Map();
  for (const tag of mergedTags) {
    const existing = tagMap.get(tag.tagName);
    if (!existing || tag.problemsSolved > existing.problemsSolved) {
      tagMap.set(tag.tagName, tag);
    }
  }
  const topics = [...tagMap.values()]
    .filter((t) => t.problemsSolved > 0)
    .sort((a, b) => b.problemsSolved - a.problemsSolved)
    .slice(0, 10)
    .map((t) => ({ name: t.tagName, slug: t.tagSlug, count: t.problemsSolved }));

  const badges = (user.badges || []).map((b) => ({
    id: b.id,
    name: b.displayName,
    icon: b.icon?.startsWith("http") ? b.icon : b.icon ? `https://leetcode.com${b.icon}` : "",
    creationDate: b.creationDate || null,
  }));

  const recentSubmissions = (data.recentAcSubmissionList || []).map((sub) => ({
    id: sub.id,
    title: sub.title,
    titleSlug: sub.titleSlug,
    timestamp: Number(sub.timestamp) * 1000,
    url: `https://leetcode.com/problems/${sub.titleSlug}/`,
  }));

  return {
    source: "leetcode-graphql",
    fetchedAt: Date.now(),
    username: user.username || username,
    profileUrl: `https://leetcode.com/u/${user.username || username}/`,
    avatar: user.profile?.userAvatar || null,
    realName: user.profile?.realName || "",
    rank: Number(user.profile?.ranking) || 0,
    totalSolved: allAc.count || 0,
    totalQuestions,
    acceptanceRate,
    submissionsPastYear,
    totalSubmissionsAllTime: allTotalSubs.submissions || 0,
    totalActiveDays: user.userCalendar?.totalActiveDays || 0,
    maxStreak: user.userCalendar?.streak || 0,
    activeYears: user.userCalendar?.activeYears || [],
    badgeCount: badges.length,
    recentBadge: user.activeBadge?.displayName || badges[0]?.name || "Active Problem Solver",
    badges,
    primaryLanguage: languages[0]?.languageName || "Java",
    primaryLanguageSolved: languages[0]?.problemsSolved || allAc.count || 0,
    languages,
    topics,
    difficulty: {
      easy: { solved: easyAc.count || 0, total: easyTotal },
      medium: { solved: mediumAc.count || 0, total: mediumTotal },
      hard: { solved: hardAc.count || 0, total: hardTotal },
    },
    submissionCalendar,
    recentSubmissions,
  };
}

async function queryGraphQL(query, username) {
  const response = await fetch(LEETCODE_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: "https://leetcode.com",
      Referer: `https://leetcode.com/u/${username}/`,
      "User-Agent": "Mozilla/5.0 (compatible; PortfolioLiveSync/1.0)",
    },
    body: JSON.stringify({
      query,
      variables: { username, limit: 12 },
    }),
    signal: AbortSignal.timeout(7000),
  });

  if (!response.ok) {
    throw new Error(`LeetCode GraphQL HTTP ${response.status}`);
  }

  const json = await response.json();
  if (json.data?.matchedUser) {
    return json.data;
  }
  throw new Error(json.errors?.[0]?.message || "LeetCode user not found");
}

async function fetchStatsApiFallback(username) {
  const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`, {
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) throw new Error(`Stats API HTTP ${res.status}`);
  const d = await res.json();
  if (d.status === "error") throw new Error(d.message || "Stats API error");

  const calendar = parseSubmissionCalendar(d.submissionCalendar);
  return {
    source: "leetcode-stats-api",
    fetchedAt: Date.now(),
    username,
    profileUrl: `https://leetcode.com/u/${username}/`,
    avatar: null,
    realName: "",
    rank: Number(d.ranking) || 0,
    totalSolved: Number(d.totalSolved) || 0,
    totalQuestions: Number(d.totalQuestions) || 4000,
    acceptanceRate: Number(d.acceptanceRate) || 0,
    submissionsPastYear: sumCalendarSubmissions(calendar),
    totalSubmissionsAllTime: 0,
    totalActiveDays: Object.keys(calendar).length,
    maxStreak: 0,
    activeYears: [],
    badgeCount: 0,
    recentBadge: null,
    badges: [],
    primaryLanguage: "Java",
    primaryLanguageSolved: Number(d.totalSolved) || 0,
    languages: [],
    topics: [],
    difficulty: {
      easy: { solved: Number(d.easySolved) || 0, total: Number(d.totalEasy) || 980 },
      medium: { solved: Number(d.mediumSolved) || 0, total: Number(d.totalMedium) || 2160 },
      hard: { solved: Number(d.hardSolved) || 0, total: Number(d.totalHard) || 1000 },
    },
    submissionCalendar: calendar,
    recentSubmissions: [],
  };
}

export async function fetchLiveLeetCodeProfile(username = "anshjaiswal2911") {
  try {
    const data = await queryGraphQL(PRIMARY_QUERY, username);
    return normalizeGraphQLPayload(data, username);
  } catch {
    try {
      const data = await queryGraphQL(MINIMAL_QUERY, username);
      return normalizeGraphQLPayload(data, username);
    } catch {
      return await fetchStatsApiFallback(username);
    }
  }
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Cache-Control", "public, s-maxage=120, stale-while-revalidate=300");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const rawUsername = String(req.query?.username || "anshjaiswal2911").trim();
  const username = USERNAME_REGEX.test(rawUsername) ? rawUsername : "anshjaiswal2911";

  try {
    const payload = await fetchLiveLeetCodeProfile(username);
    if (!payload) {
      return res.status(404).json({ error: "LeetCode profile not found" });
    }
    return res.status(200).json(payload);
  } catch (err) {
    return res.status(502).json({
      error: "Unable to fetch live LeetCode metrics",
      detail: err instanceof Error ? err.message : "Unknown error",
    });
  }
}

