import { useState } from "react";
import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import { FaJava, FaTrophy, FaCalendarCheck } from "react-icons/fa6";
import { ExternalLink, Terminal, Code2, ArrowUpRight, Flame } from "lucide-react";

// =====================================================
// LEETCODE STATS & DATA (From Verified Profile)
// =====================================================
const LEETCODE_DATA = {
  username: "anshjaiswal2911",
  profileUrl: "https://leetcode.com/u/anshjaiswal2911/",
  rank: "1,904,210",
  totalSolved: 88,
  totalQuestions: 4095,
  submissionsPastYear: 189,
  totalActiveDays: 60,
  maxStreak: 26,
  recentBadge: "50 Days Badge 2026",
  primaryLanguage: "Java",
  difficulty: {
    easy: { solved: 40, total: 974, color: "#00B8A3", label: "Easy" },
    medium: { solved: 43, total: 2135, color: "#FFC01E", label: "Medium" },
    hard: { solved: 5, total: 986, color: "#FF375F", label: "Hard" },
  },
  recentSubmissions: [
    { name: "Number of Closed Islands", diff: "Medium", tag: "DFS • Matrix", time: "Recent" },
    { name: "Count Days Spent Together", diff: "Easy", tag: "Math • Simulation", time: "1 day ago" },
    { name: "Maximum K to Sort a Permutation", diff: "Medium", tag: "Greedy • Sorting", time: "2 days ago" },
    { name: "Minimum Operations to Sort a String", diff: "Medium", tag: "Two Pointers", time: "3 days ago" },
    { name: "Sum of Sortable Integers", diff: "Medium", tag: "Array • Math", time: "5 days ago" },
  ],
  topics: [
    "Arrays & Matrix",
    "Graphs (DFS/BFS)",
    "Two Pointers",
    "Binary Search",
    "Sorting & Greedy",
    "Dynamic Programming",
    "Math & Simulation",
  ],
};

// Activity matrix simulation (matching the screenshot's active streak)
const HEATMAP_WEEKS = 24;
const DAYS_PER_WEEK = 7;

function generateHeatmap() {
  const grid = [];
  for (let w = 0; w < HEATMAP_WEEKS; w++) {
    const week = [];
    for (let d = 0; d < DAYS_PER_WEEK; d++) {
      let level = 0;
      if (w >= 16) {
        const rand = (w * 7 + d * 13) % 10;
        if (rand > 6) level = 3;
        else if (rand > 3) level = 2;
        else level = 1;
      } else if (w >= 13 && (d === 1 || d === 3 || d === 5)) {
        level = 2;
      }
      week.push(level);
    }
    grid.push(week);
  }
  return grid;
}

const HEATMAP_DATA = generateHeatmap();

export default function LeetCode() {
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
              <SiLeetcode className="text-sm" />
              Algorithmic Problem Solving
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              LeetCode <span className="text-[#FFA116] drop-shadow-[0_0_25px_rgba(255,161,22,0.45)]">Showcase</span>
            </h2>

            <p className="mt-3.5 text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
              Consistent competitive programming in <strong className="text-white">Java</strong>. Solving core interview algorithms with an emphasis on optimal time & space complexity.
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
              <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">{LEETCODE_DATA.totalSolved}</span>
              <span className="text-xs text-gray-500 font-mono">/ 4,095</span>
            </div>
            <p className="text-[11px] text-emerald-400 mt-1 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              54.5% Medium & Hard
            </p>
          </div>

          {/* Submissions */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md group">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider">Submissions</span>
              <Terminal size={16} className="text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">{LEETCODE_DATA.submissionsPastYear}</span>
              <span className="text-xs text-gray-500">in past year</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">High submission frequency</p>
          </div>

          {/* Max Streak */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md group">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider">Max Streak</span>
              <Flame size={16} className="text-orange-400 group-hover:scale-125 transition-transform" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-orange-400 font-mono">{LEETCODE_DATA.maxStreak}</span>
              <span className="text-xs text-gray-400">Days</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">{LEETCODE_DATA.totalActiveDays} Total Active Days</p>
          </div>

          {/* Badge */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 backdrop-blur-md group">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider">Recognition</span>
              <FaTrophy className="text-amber-300 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base sm:text-lg font-bold text-white truncate">{LEETCODE_DATA.recentBadge}</div>
            <p className="text-[11px] text-amber-400/90 mt-1 font-medium">Rank: #{LEETCODE_DATA.rank}</p>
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
                <div className="w-11 h-11 rounded-xl bg-[#FFA116]/10 border border-[#FFA116]/30 flex items-center justify-center text-[#FFA116] shadow-[0_0_15px_rgba(255,161,22,0.2)]">
                  <SiLeetcode size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">anshjaiswal2911</h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Active Coder" />
                  </div>
                  <p className="text-xs text-gray-400">Global Rank: #{LEETCODE_DATA.rank}</p>
                </div>
              </div>

              <a
                href={LEETCODE_DATA.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-900 border border-zinc-700/80 hover:border-amber-400 text-gray-300 hover:text-white transition-all text-xs flex items-center gap-1 group"
                aria-label="View on LeetCode"
              >
                <span>Profile</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Circular Gauge / Solved Numbers */}
            <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-zinc-800/80">
              {/* Radial representation */}
              <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background Track */}
                  <circle cx="50" cy="50" r="40" stroke="#27272a" strokeWidth="8" fill="transparent" />
                  
                  {/* Easy Ring */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#00B8A3"
                    strokeWidth="8"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * (LEETCODE_DATA.difficulty.easy.solved / LEETCODE_DATA.totalSolved))}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                  {/* Medium Ring Overlay */}
                  <circle
                    cx="50"
                    cy="50"
                    r="32"
                    stroke="#FFC01E"
                    strokeWidth="7"
                    strokeDasharray="201"
                    strokeDashoffset={201 - (201 * (LEETCODE_DATA.difficulty.medium.solved / LEETCODE_DATA.totalSolved))}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                  {/* Hard Ring Overlay */}
                  <circle
                    cx="50"
                    cy="50"
                    r="24"
                    stroke="#FF375F"
                    strokeWidth="6"
                    strokeDasharray="150.8"
                    strokeDashoffset={150.8 - (150.8 * (LEETCODE_DATA.difficulty.hard.solved / LEETCODE_DATA.totalSolved))}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold text-white font-mono leading-none">{LEETCODE_DATA.totalSolved}</span>
                  <span className="text-[10px] text-gray-400 font-mono tracking-wider uppercase mt-1">Solved</span>
                </div>
              </div>

              {/* Progress bars list */}
              <div className="flex-1 w-full space-y-3">
                {/* Easy */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#00B8A3]">Easy</span>
                    <span className="text-gray-300 font-mono">
                      {LEETCODE_DATA.difficulty.easy.solved}{" "}
                      <span className="text-gray-500">/ {LEETCODE_DATA.difficulty.easy.total}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#00B8A3]"
                      style={{ width: `${(LEETCODE_DATA.difficulty.easy.solved / 60) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Medium */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#FFC01E]">Medium</span>
                    <span className="text-gray-300 font-mono">
                      {LEETCODE_DATA.difficulty.medium.solved}{" "}
                      <span className="text-gray-500">/ {LEETCODE_DATA.difficulty.medium.total}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#FFC01E]"
                      style={{ width: `${(LEETCODE_DATA.difficulty.medium.solved / 60) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Hard */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#FF375F]">Hard</span>
                    <span className="text-gray-300 font-mono">
                      {LEETCODE_DATA.difficulty.hard.solved}{" "}
                      <span className="text-gray-500">/ {LEETCODE_DATA.difficulty.hard.total}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#FF375F]"
                      style={{ width: `${(LEETCODE_DATA.difficulty.hard.solved / 15) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Language & Speciality Info */}
            <div className="pt-5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                  <FaJava size={18} />
                </div>
                <div>
                  <div className="font-bold text-white">Java Specialization</div>
                  <div className="text-gray-400">88 Problems (100% in Java)</div>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-700 text-gray-300 font-mono text-[11px]">
                OOP & Collections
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
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-xs text-gray-400 hidden sm:inline">
                  anshjaiswal2911@leetcode-runtime: ~
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 bg-amber-950/40 px-2.5 py-1 rounded-md border border-amber-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Java 21 • Submissions Verified
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Activity Heatmap Grid */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <FaCalendarCheck className="text-emerald-400" />
                    Consistency Heatmap (Past Months)
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400">189 Submissions</span>
                </div>

                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60 overflow-x-auto">
                  <div className="flex gap-1 min-w-[340px]">
                    {HEATMAP_DATA.map((week, wIndex) => (
                      <div key={wIndex} className="flex flex-col gap-1">
                        {week.map((level, dIndex) => {
                          const bg =
                            level === 3
                              ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                              : level === 2
                              ? "bg-emerald-600/80"
                              : level === 1
                              ? "bg-emerald-900/60"
                              : "bg-zinc-800/60";
                          return (
                            <div
                              key={dIndex}
                              className={`w-2.5 h-2.5 rounded-xs ${bg} transition-colors hover:scale-125`}
                              title={`Day ${dIndex + 1}, Week ${wIndex + 1}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono mt-2 pt-2 border-t border-zinc-800/40">
                    <span>May</span>
                    <span>Jun</span>
                    <span>Jul</span>
                    <span>Aug</span>
                    <span>Sep</span>
                    <span>Oct (Peak Streak)</span>
                  </div>
                </div>
              </div>

              {/* Recent Accepted Submissions */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Terminal size={14} className="text-cyan-400" />
                    Recent Accepted Algorithms
                  </span>
                  <span className="text-[11px] text-gray-500 font-mono">100% Pass Rate</span>
                </div>

                <div className="space-y-2">
                  {LEETCODE_DATA.recentSubmissions.map((sub, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 hover:border-amber-500/30 transition-all text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 shrink-0">
                          AC
                        </span>
                        <span className="font-medium text-white truncate">{sub.name}</span>
                        <span className="text-[10px] text-gray-400 font-mono hidden sm:inline">
                          [{sub.tag}]
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            sub.diff === "Easy"
                              ? "bg-teal-950/60 text-[#00B8A3] border border-teal-500/20"
                              : "bg-amber-950/60 text-[#FFC01E] border border-amber-500/20"
                          }`}
                        >
                          {sub.diff}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono hidden md:inline">
                          {sub.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Algorithmic Topics Tags */}
              <div className="pt-1">
                <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Key Algorithmic Patterns:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {LEETCODE_DATA.topics.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] text-gray-300 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Profile CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-800/80">
                <p className="text-xs text-gray-400 text-center sm:text-left">
                  Continuously solving daily challenges & preparing for SDE-1 interviews.
                </p>

                <a
                  href={LEETCODE_DATA.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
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
