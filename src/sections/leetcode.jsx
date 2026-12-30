import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { useLeetCodeStats } from "../hooks/useLeetCodeStats";
import { formatRank, formatRelativeTime } from "../lib/leetcode";

export default function LeetCode() {
  const { data, isSyncing, isLive, refresh } = useLeetCodeStats();
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [hoveredDiff, setHoveredDiff] = useState(null);

  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const easySolved = data.difficulty.easy.solved || 0;
  const mediumSolved = data.difficulty.medium.solved || 0;
  const hardSolved = data.difficulty.hard.solved || 0;
  const totalSolved = Math.max(1, data.totalSolved || easySolved + mediumSolved + hardSolved);

  const easyFrac = easySolved / totalSolved;
  const mediumFrac = mediumSolved / totalSolved;
  const hardFrac = hardSolved / totalSolved;

  const R = 68;
  const C = 2 * Math.PI * R;
  const gap = 8;

  const centerNumber =
    hoveredDiff === "easy"
      ? easySolved
      : hoveredDiff === "medium"
      ? mediumSolved
      : hoveredDiff === "hard"
      ? hardSolved
      : data.totalSolved;

  const centerLabel =
    hoveredDiff === "easy"
      ? "Easy Solved"
      : hoveredDiff === "medium"
      ? "Medium Solved"
      : hoveredDiff === "hard"
      ? "Hard Solved"
      : "Solved";

  const centerColor =
    hoveredDiff === "easy"
      ? "#00B8A3"
      : hoveredDiff === "medium"
      ? "#FFC01E"
      : hoveredDiff === "hard"
      ? "#FF375F"
      : "#FFFFFF";

  const difficulties = [
    {
      key: "easy",
      label: "Easy",
      solved: easySolved,
      total: data.difficulty.easy.total,
      color: "#00B8A3",
      pct: Math.min(100, easyFrac * 100),
    },
    {
      key: "medium",
      label: "Medium",
      solved: mediumSolved,
      total: data.difficulty.medium.total,
      color: "#FFC01E",
      pct: Math.min(100, mediumFrac * 100),
    },
    {
      key: "hard",
      label: "Hard",
      solved: hardSolved,
      total: data.difficulty.hard.total,
      color: "#FF375F",
      pct: Math.min(100, hardFrac * 100),
    },
  ];

  return (
    <section
      id="leetcode"
      className="relative w-full bg-black text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-zinc-900"
    >
      <div className="max-w-5xl mx-auto">
        {/* ================= CLEAN HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-3">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isSyncing ? "bg-cyan-400 animate-ping" : isLive ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            <span>
              {isSyncing
                ? "Syncing live profile..."
                : data.fetchedAt
                ? `Live · synced ${formatRelativeTime(data.fetchedAt, nowTick)}`
                : "LeetCode Profile"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            LeetCode <span className="text-[#FFA116]">Progress</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-lg mx-auto">
            Consistent DSA problem solving in <span className="text-white font-medium">{data.primaryLanguage}</span>, synced live from my profile.
          </p>
        </motion.div>

        {/* ================= SINGLE CLEAN CARD ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-[#0a0a0d] border border-white/[0.08] p-6 sm:p-10 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT: Clean Concentric Ring + Simple Bars */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-44 h-44 flex items-center justify-center mb-7">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 164 164">
                  <circle cx="82" cy="82" r={R} fill="none" stroke="#18181b" strokeWidth="10" />
                  <circle
                    cx="82"
                    cy="82"
                    r={R}
                    fill="none"
                    stroke="#00B8A3"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(0, easyFrac * C - gap)} ${C}`}
                    strokeDashoffset={0}
                    opacity={!hoveredDiff || hoveredDiff === "easy" ? 1 : 0.25}
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredDiff("easy")}
                    onMouseLeave={() => setHoveredDiff(null)}
                  />
                  <circle
                    cx="82"
                    cy="82"
                    r={R}
                    fill="none"
                    stroke="#FFC01E"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(0, mediumFrac * C - gap)} ${C}`}
                    strokeDashoffset={-(easyFrac * C)}
                    opacity={!hoveredDiff || hoveredDiff === "medium" ? 1 : 0.25}
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredDiff("medium")}
                    onMouseLeave={() => setHoveredDiff(null)}
                  />
                  <circle
                    cx="82"
                    cy="82"
                    r={R}
                    fill="none"
                    stroke="#FF375F"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(0, hardFrac * C - gap)} ${C}`}
                    strokeDashoffset={-((easyFrac + mediumFrac) * C)}
                    opacity={!hoveredDiff || hoveredDiff === "hard" ? 1 : 0.25}
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredDiff("hard")}
                    onMouseLeave={() => setHoveredDiff(null)}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span
                    className="text-4xl font-bold leading-none transition-colors duration-200"
                    style={{ color: centerColor }}
                  >
                    {centerNumber}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400 mt-1.5">
                    {centerLabel}
                  </span>
                </div>
              </div>

              {/* Clean 3-row breakdown */}
              <div className="w-full max-w-xs space-y-3.5">
                {difficulties.map((d) => (
                  <div
                    key={d.key}
                    onMouseEnter={() => setHoveredDiff(d.key)}
                    onMouseLeave={() => setHoveredDiff(null)}
                    className="cursor-pointer group"
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                      <span className="font-medium" style={{ color: d.color }}>
                        {d.label}
                      </span>
                      <span className="text-zinc-200">
                        {d.solved}
                        <span className="text-zinc-500"> / {d.total}</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-900 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 group-hover:brightness-110"
                        style={{ width: `${d.pct}%`, backgroundColor: d.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Clean Key Metrics + Profile Footer */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-7 pb-7 border-b border-white/[0.07]">
                <div>
                  <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Total Solved
                  </div>
                  <div className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    {data.totalSolved}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Acceptance
                  </div>
                  <div className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    {data.acceptanceRate ? `${data.acceptanceRate}%` : "—"}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Max Streak
                  </div>
                  <div className="mt-1.5 text-2xl sm:text-3xl font-bold text-orange-400">
                    {data.maxStreak}d
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Active Days
                  </div>
                  <div className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    {data.totalActiveDays}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Submissions (1Y)
                  </div>
                  <div className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    {data.submissionsPastYear}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Global Rank
                  </div>
                  <div className="mt-1.5 text-xl sm:text-2xl font-bold text-white truncate">
                    #{formatRank(data.rank)}
                  </div>
                </div>
              </div>

              {/* Clean Footer Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-zinc-200">
                    <FaJava className="text-orange-400" size={14} />
                    {data.primaryLanguage} ({data.primaryLanguageSolved} solved)
                  </span>
                  <span className="text-zinc-700">•</span>
                  <span className="text-amber-300/90">
                    {data.recentBadge || "50 Days Badge 2026"}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={refresh}
                    disabled={isSyncing}
                    title="Sync live stats"
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-400 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw size={14} className={isSyncing ? "animate-spin text-cyan-400" : ""} />
                  </button>

                  <a
                    href={data.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFA116] hover:bg-amber-400 text-black font-semibold text-xs sm:text-sm transition-all active:scale-95"
                  >
                    <SiLeetcode size={15} />
                    <span>View Profile</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
