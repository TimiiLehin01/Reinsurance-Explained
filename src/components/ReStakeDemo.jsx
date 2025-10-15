import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReStakeDemo() {
  const [usdcAmount, setUsdcAmount] = useState("");
  const [mintedToken, setMintedToken] = useState(null);
  const [stage, setStage] = useState("idle");

  const handleStake = () => {
    if (!usdcAmount || isNaN(usdcAmount)) return;
    setStage("staking");

    setTimeout(() => {
      const tkn = Number(usdcAmount) > 100 ? "reUSDe" : "reUSD";
      setMintedToken(tkn);
      setStage("deployed");

      setTimeout(() => {
        setStage("finished");
      }, 4000);
    }, 2000);
  };

  return (
    <section className="re-panel">
      <h2 className="re-title">Reinsurance Interaction </h2>

      <div className="re-input-area">
        <input
          type="text"
          placeholder="Enter USDC amount"
          value={usdcAmount}
          onChange={(e) => setUsdcAmount(e.target.value)}
        />
        <button
          onClick={handleStake}
          disabled={stage !== "idle"}
          className="stake-btn"
        >
          {stage === "idle" ? "Stake →" : "Processing..."}
        </button>
      </div>

      <div className="re-flow">
        <svg viewBox="0 0 350 140" width="100%" height="140">
          <motion.circle
            cx="50"
            cy="70"
            r="20"
            className="node node-usdc"
            animate={{ scale: stage !== "idle" ? [1, 1.1, 1] : 1 }}
            transition={{
              duration: 1,
              repeat: stage !== "idle" ? Infinity : 0,
            }}
          />
          <text x="40" y="75" className="node-label">
            USDC
          </text>

          <motion.line
            x1="70"
            y1="70"
            x2="280"
            y2="70"
            className="flow-line"
            initial={{ pathLength: 0 }}
            animate={{
              pathLength:
                stage === "staking"
                  ? [0, 1, 0]
                  : stage === "deployed" || stage === "finished"
                  ? 1
                  : 0,
            }}
            transition={{
              duration: 2,
              repeat: stage === "staking" ? Infinity : 0,
              ease: "easeInOut",
            }}
          />

          <motion.circle
            cx="300"
            cy="70"
            r="20"
            className="node node-re"
            animate={{
              scale:
                stage === "deployed" || stage === "finished" ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 1.2,
              repeat:
                stage === "deployed" || stage === "finished" ? Infinity : 0,
            }}
          />
          <text x="292" y="75" className="node-label">
            Re
          </text>
        </svg>
      </div>

      <AnimatePresence>
        {stage === "staking" && (
          <motion.div
            className="re-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Deploying reinsurance contract...
          </motion.div>
        )}

        {stage === "deployed" && (
          <motion.div
            className="re-status success"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            ✅ You’ve been reinsured! Minted <strong>{mintedToken}</strong>
          </motion.div>
        )}

        {stage === "finished" && (
          <motion.div
            className="re-status yield"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ⏳ Claim cycle complete — yield ready for redemption.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
