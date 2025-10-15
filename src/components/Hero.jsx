import React from "react";
import { motion } from "framer-motion";
import { RiShieldCheckLine } from "react-icons/ri";

export default function Hero() {
  return (
    <header
      className="min-h-screen flex items-center justify-center"
      role="banner"
    >
      <div className="container mx-auto text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 mb-6 justify-center">
            <div className="p-3 rounded-full bg-white/5">
              <RiShieldCheckLine className="text-reBlue text-2xl" aria-hidden />
            </div>
            <span className="text-sm text-reBlue/90 font-semibold">
              Re: REINSURANCE ONCHAIN
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight glow">
            Reinsurance — Shown Clearly, Simply, and On-Chain.
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
            Explore how capital moves from investors into on-chain risk pools,
            how reinsurance contracts are executed via Surplus Notes and §114
            Trust accounts, and how payouts return to token holders.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#reinsurance"
              className="btn px-5 py-3 rounded-md bg-reBlue text-reDark font-semibold shadow-md hover:opacity-95"
            >
              Where Reinsurance Happens
            </a>
            <a
              href="#reflow"
              className="btn px-5 py-3 rounded-md border border-white/10 text-sm"
            >
              See Capital Flow
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
