import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import { FaJava, FaTrophy, FaCalendarCheck } from "react-icons/fa6";
import { ExternalLink, Terminal, Code2, ArrowUpRight, Flame, RefreshCw, Activity } from "lucide-react";
import { useLeetCodeStats } from "../hooks/useLeetCodeStats";
import {
  buildHeatmapFromCalendar,
  formatRank,
  formatRelativeTime,
} from "../lib/leetcode";

export default function LeetCode() {
  const { data, isSyncing, isLive, refresh } = useLeetCodeStats();
  const [nowTick, setNowTick] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const heatmap = useMemo(
    () => buildHeatmapFromCalendar(data.submissionCalendar, 24),
    [data.submissionCalendar]
  );

  const easySolved = data.difficulty.easy.solved || 0;
  const mediumSolved = data.difficulty.medium.solved || 0;
  const hardSolved = data.difficulty.hard.solved || 0;
  const totalSolved = Math.max(1, data.totalSolved || easySolved + mediumSolved + hardSolved);

  const mediumHardPct = Math.round(((mediumSolved + hardSolved) / totalSolved) * 100);
  const easyShare = Math.min(100, (easySolved / totalSolved) * 100);
  const mediumShare = Math.min(100, (mediumSolved / totalSolved) * 100);
  const hardShare = Math.min(100, (hardSolved / totalSolved) * 100);

  const lastSyncedLabel = data.fetchedAt
    ? `Updated ${formatRelativeTime(data.fetchedAt, nowTick)}`
    : "Live profile";

  return (
    <section
      id="leetcode"
      className="relative w-full bg-black text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-zinc-900/60"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute left-[-150px] top-[20%] h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[160px]" />
      <div className="pointer-events-none absolute right-[-150px] bottom-[15%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/40 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <span
                className={`w-2 h-2 rounded-full ${
                  isSyncing
                    ? "bg-cyan-400 animate-ping"
                    : isLive
                    ? "bg-emerald-400 animate-pulse"
                    : "bg-amber-400"
                }`}
              />
              <SiLeetcode className="text-sm" />
              Algorithmic Problem Solving
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              LeetCode <span className="text-[#FFA116] drop-shadow-[0_0_25px_rgba(255,161,22,0.45)]">Showcase</span>
            </h2>

            <p className="mt-3.5 text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
              Consistent competitive programming in <strong className="text-white">{data.primaryLanguage}</strong>. Live-synced with LeetCode so every solved problem and streak stays up to date.
            </p>
          </motion.div>
        </div>

        {/* ================= STATS SUMMARY CARDS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8"
        >
          {/* Total Solved */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md group">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider">Total Solved</span>
              <Code2 size={16} className="text-amber-400 group-hover:rotate-12 transition-transform" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                {data.totalSolved}
              </span>
              <span className="text-xs text-gray-500 font-mono">
                / {Number(data.totalQuestions).toLocaleString("en-US")}
              </span>
            </div>
            <p className="text-[11px] text-emerald-400 mt-1 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {mediumHardPct}% Medium & Hard
            </p>
          </div>

          {/* Acceptance & Submissions */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md group">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider">Acceptance</span>
              <Activity size={16} className="text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                {data.acceptanceRate ? `${data.acceptanceRate}%` : data.submissionsPastYear}
              </span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">
              {data.submissionsPastYear} submissions (past year)
            </p>
          </div>

          {/* Max Streak */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md group">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider">Max Streak</span>
              <Flame size={16} className="text-orange-400 group-hover:scale-125 transition-transform" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-orange-400 font-mono">
                {data.maxStreak}
              </span>
              <span className="text-xs text-gray-400">Days</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">
              {data.totalActiveDays} Total Active Days
            </p>
          </div>

          {/* Badge & Rank */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md group">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider">
                {data.badgeCount ? `Badges (${data.badgeCount})` : "Recognition"}
              </span>
              <FaTrophy className="text-amber-300 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base sm:text-lg font-bold text-white truncate" title={data.recentBadge || ""}>
              {data.recentBadge || "Active Solver"}
            </div>
            <p className="text-[11px] text-amber-400/90 mt-1 font-medium">
              Rank: #{formatRank(data.rank)}
            </p>
          </div>
        </motion.div>

        {/* ================= MAIN TWO-COLUMN DASHBOARD ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* LEFT: SOLVED BREAKDOWN & PROFILE (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-2xl bg-zinc-950/90 border border-zinc-800/80 p-5 sm:p-7 backdrop-blur-xl shadow-2xl relative overflow-hidden"
          >
            {/* Top profile bar */}
            <div className="flex items-center justify-between pb-5 border-b border-zinc-800/80">
              <div className="flex items-center gap-3">
                {data.avatar ? (
                  <img
                    src={data.avatar}
                    alt={data.username}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-cover border border-[#FFA116]/40 shadow-[0_0_15px_rgba(255,161,22,0.2)]"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-[#FFA116]/10 border border-[#FFA116]/30 flex items-center justify-center text-[#FFA116] shadow-[0_0_15px_rgba(255,161,22,0.2)]">
                    <SiLeetcode size={24} />
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">{data.username}</h3>
                    <span
                      className={`w-2 h-2 rounded-full ${isLive ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`}
                      title={isLive ? "Live Synced" : "Cached Snapshot"}
                    />
                  </div>
                  <p className="text-xs text-gray-400">Global Rank: #{formatRank(data.rank)}</p>
                </div>
              </div>

              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LEETCODE"
                className="p-2 rounded-lg bg-zinc-900 border border-zinc-700/80 hover:border-amber-400 text-gray-300 hover:text-white transition-all text-xs flex items-center gap-1 group"
                aria-label="View on LeetCode"
              >
                <span>Profile</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Circular Gauge / Solved Numbers */}
            <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-zinc-800/80">
              <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#27272a" strokeWidth="8" fill="transparent" />

                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#00B8A3"
                    strokeWidth="8"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - 251.2 * (easySolved / totalSolved)}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="32"
                    stroke="#FFC01E"
                    strokeWidth="7"
                    strokeDasharray="201"
                    strokeDashoffset={201 - 201 * (mediumSolved / totalSolved)}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="24"
                    stroke="#FF375F"
                    strokeWidth="6"
                    strokeDasharray="150.8"
                    strokeDashoffset={150.8 - 150.8 * (hardSolved / totalSolved)}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold text-white font-mono leading-none">
                    {data.totalSolved}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono tracking-wider uppercase mt-1">
                    Solved
                  </span>
                </div>
              </div>

              <div className="flex-1 w-full space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#00B8A3]">Easy</span>
                    <span className="text-gray-300 font-mono">
                      {easySolved}{" "}
                      <span className="text-gray-500">/ {data.difficulty.easy.total}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#00B8A3] transition-all duration-700 ease-out"
                      style={{ width: `${easyShare}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#FFC01E]">Medium</span>
                    <span className="text-gray-300 font-mono">
                      {mediumSolved}{" "}
                      <span className="text-gray-500">/ {data.difficulty.medium.total}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#FFC01E] transition-all duration-700 ease-out"
                      style={{ width: `${mediumShare}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#FF375F]">Hard</span>
                    <span className="text-gray-300 font-mono">
                      {hardSolved}{" "}
                      <span className="text-gray-500">/ {data.difficulty.hard.total}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#FF375F] transition-all duration-700 ease-out"
                      style={{ width: `${hardShare}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                  <FaJava size={18} />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-white truncate">
                    {data.primaryLanguage} Specialization
                  </div>
                  <div className="text-gray-400 truncate">
                    {data.primaryLanguageSolved} Problems Solved
                  </div>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-700 text-gray-300 font-mono text-[11px] shrink-0">
                {data.languages?.length > 1
                  ? `${data.languages.length} Languages`
                  : "OOP & Collections"}
              </span>
            </div>
          </motion.div>

          {/* RIGHT: DEVELOPER TERMINAL & RECENT SOLUTIONS (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl bg-zinc-950/90 border border-zinc-800/80 overflow-hidden backdrop-blur-xl shadow-2xl"
          >
            {/* macOS Style Terminal Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-zinc-900/90 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-xs text-gray-400 hidden sm:inline">
                  {data.username}@leetcode-runtime: ~
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-md border ${
                    isLive
                      ? "text-emerald-400 bg-emerald-950/40 border-emerald-500/25"
                      : "text-amber-400 bg-amber-950/40 border-amber-500/20"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSyncing
                        ? "bg-cyan-400 animate-ping"
                        : isLive
                        ? "bg-emerald-400 animate-pulse"
                        : "bg-amber-400"
                    }`}
                  />
                  {isSyncing ? "Syncing..." : lastSyncedLabel}
                </div>

                <button
                  type="button"
                  onClick={refresh}
                  disabled={isSyncing}
                  data-cursor="REFRESH"
                  title="Refresh live LeetCode stats"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700 text-[11px] font-mono text-gray-200 transition-all disabled:opacity-60 cursor-pointer"
                >
                  <RefreshCw size={12} className={isSyncing ? "animate-spin text-cyan-400" : ""} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Activity Heatmap Grid */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <FaCalendarCheck className="text-emerald-400" />
                    {heatmap.hasLiveEntries ? "Live Activity Heatmap (24 Weeks)" : "Consistency Heatmap"}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400">
                    {data.submissionsPastYear} Submissions
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60 overflow-x-auto">
                  <div className="flex gap-1 min-w-[340px]">
                    {heatmap.weeks.map((week, wIndex) => (
                      <div key={wIndex} className="flex flex-col gap-1">
                        {week.map((cell, dIndex) => {
                          if (cell.level === -1) {
                            return <div key={dIndex} className="w-2.5 h-2.5 rounded-xs bg-transparent" />;
                          }
                          const bg =
                            cell.level >= 4
                              ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                              : cell.level === 3
                              ? "bg-emerald-500/90"
                              : cell.level === 2
                              ? "bg-emerald-700/85"
                              : cell.level === 1
                              ? "bg-emerald-900/75"
                              : "bg-zinc-800/60";
                          return (
                            <div
                              key={dIndex}
                              className={`w-2.5 h-2.5 rounded-xs ${bg} transition-transform hover:scale-125`}
                              title={
                                cell.date
                                  ? `${cell.date}: ${cell.count} submission${cell.count === 1 ? "" : "s"}`
                                  : undefined
                              }
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono mt-2 pt-2 border-t border-zinc-800/40">
                    {heatmap.monthLabels.map((m, idx) => (
                      <span key={`${m.label}-${idx}`}>{m.label}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Accepted Submissions */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Terminal size={14} className="text-cyan-400" />
                    Recent Accepted Submissions
                  </span>
                  <span className="text-[11px] text-gray-500 font-mono">
                    {isLive ? "Live Feed" : "Verified AC"}
                  </span>
                </div>

                <div className="space-y-2">
                  {data.recentSubmissions.slice(0, 5).map((sub, i) => (
                    <a
                      key={sub.id || `${sub.titleSlug}-${i}`}
                      href={sub.url || `https://leetcode.com/problems/${sub.titleSlug}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 hover:border-amber-500/40 hover:bg-zinc-900/80 transition-all text-xs group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 shrink-0">
                          AC
                        </span>
                        <span className="font-medium text-white group-hover:text-amber-300 transition-colors truncate">
                          {sub.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        <span className="text-[10px] text-gray-400 font-mono">
                          {formatRelativeTime(sub.timestamp, nowTick)}
                        </span>
                        <ArrowUpRight
                          size={12}
                          className="text-gray-500 group-hover:text-amber-400 transition-colors"
                        />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Core Algorithmic Topics Tags */}
              <div className="pt-1">
                <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Key Algorithmic Patterns:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {data.topics.slice(0, 8).map((t, i) => {
                    const label = typeof t === "string" ? t : t.name;
                    const count = typeof t === "object" && t.count ? t.count : null;
                    return (
                      <span
                        key={`${label}-${i}`}
                        className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] text-gray-300 font-mono"
                      >
                        {label}
                        {count ? <span className="text-amber-400/90 ml-1">({count})</span> : null}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Direct Profile CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-800/80">
                <p className="text-xs text-gray-400 text-center sm:text-left">
                  Auto-updates every 5m & on tab focus as new problems are solved.
                </p>

                <a
                  href={data.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="PROFILE"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-black bg-gradient-to-r from-[#FFA116] to-amber-300 hover:from-amber-400 hover:to-yellow-200 transition-all shadow-[0_0_20px_rgba(255,161,22,0.35)] hover:shadow-[0_0_28px_rgba(255,161,22,0.5)] active:scale-95 shrink-0"
                >
                  <SiLeetcode size={16} />
                  Open LeetCode Profile
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
