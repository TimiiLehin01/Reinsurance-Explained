import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReFlow() {
  const [mode, setMode] = useState("overview");
  const [usdcPosition, setUsdcPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setUsdcPosition((prev) => (prev + 1) % 100);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reflow" className="py-20 bg-[#020b12]">
      <div className="max-w-5xl mx-auto text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-cyan-400"
        >
          How Reinsurance Flows on Re — Visualized with USDC 💠
        </motion.h2>
        <p className="text-gray-400 mt-3">
          Follow how investors deposit capital in USDC → how Re’s smart
          contracts manage that capital through reinsurance layers → and how
          claims are paid out transparently.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-10 justify-center">
        <div className="flex flex-col items-start md:w-1/3 w-full px-5">
          <h3 className="text-lg font-semibold text-white mb-3">
            Capital & Claim Flow
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            Toggle between the stages to visualize how capital moves across Re’s
            infrastructure.
          </p>
          <div className="flex gap-2 mb-4 flex-wrap">
            {["overview", "reinsurance", "claims"].map((view) => (
              <button
                key={view}
                onClick={() => setMode(view)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  mode === view
                    ? "bg-cyan-400 text-black"
                    : "bg-white/5 text-gray-300"
                } transition-all duration-300`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            ))}
          </div>

          <ol className="list-decimal ml-5 text-gray-300 text-sm space-y-2">
            <li>
              <strong>Deposit:</strong> Investors deposit USDC into the Re
              Liquidity Pool (ICL).
            </li>
            <li>
              <strong>Commit:</strong> Funds are committed via Surplus Notes to
              licensed reinsurers.
            </li>
            <li>
              <strong>Execute:</strong> The pool underwrites risk and provides
              coverage to protocols.
            </li>
            <li>
              <strong>Settle:</strong> On maturity or valid claims, payouts are
              made instantly back to holders.
            </li>
          </ol>
        </div>

        <motion.div
          className="flex-1 relative flex items-center justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <svg
            viewBox="0 0 420 340"
            preserveAspectRatio="xMidYMid meet"
            className="w-full max-w-md"
          >
            <rect
              x="12"
              y="16"
              width="170"
              height="54"
              rx="8"
              fill="#041722"
              stroke="#0ea5a4"
            />
            <text x="24" y="46" fill="#dff6f6" fontSize="12">
              ICL (Investor USDC)
            </text>

            <path d="M190 42 L250 42" stroke="#7df9ff" strokeWidth="2" />
            <polygon points="248,38 256,42 248,46" fill="#7df9ff" />
            <rect
              x="260"
              y="10"
              width="150"
              height="54"
              rx="8"
              fill="#041722"
              stroke="#ffd166"
            />
            <text x="272" y="36" fill="#ffd166" fontSize="12">
              Surplus Note (on-chain)
            </text>

            {/* Trust */}
            <path d="M335 64 L335 110" stroke="#7df9ff" strokeWidth="2" />
            <rect
              x="240"
              y="118"
              width="170"
              height="44"
              rx="8"
              fill="#02121a"
              stroke="#7df9ff"
            />
            <text x="252" y="146" fill="#dff6f6" fontSize="11">
              §114 Trust (oracle-verified)
            </text>

            <path d="M240 140 L140 200" stroke="#7df9ff" strokeWidth="2" />
            <rect
              x="30"
              y="200"
              width="200"
              height="72"
              rx="10"
              fill="#031624"
              stroke="#0ea5a4"
            />
            <text x="44" y="234" fill="#dff6f6" fontSize="12">
              Risk Pool (Cell) — Reinsurance Contract
            </text>

            <AnimatePresence>
              {mode === "claims" && (
                <motion.circle
                  cx="140"
                  cy="230"
                  r="8"
                  fill="#ff6b6b"
                  animate={{
                    r: [6, 12, 6],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
            </AnimatePresence>

            {mode === "reinsurance" && (
              <motion.path
                d="M60 200 L120 140 L240 114 L260 64 L200 42 L120 42"
                stroke="#ffd166"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2 }}
              />
            )}

            <motion.circle
              cx={60 + usdcPosition * 2}
              cy={
                42 +
                10 * Math.sin((usdcPosition / 100) * Math.PI * 2) +
                (mode === "claims" ? 100 : 0)
              }
              r="7"
              fill="#5ad1ff"
              stroke="#b8f3ff"
              strokeWidth="1"
              className="shadow-md"
            />
          </svg>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="text-center text-gray-400 mt-10 px-5"
      >
        This is the decentralized future of reinsurance — capital, trust, and
        payouts all verified on-chain. The flow you see here is what powers{" "}
        <span className="text-cyan-400 font-semibold">Re</span>’s mission to
        make real-world insurance transparent and borderless.
      </motion.p>
    </section>
  );
}
