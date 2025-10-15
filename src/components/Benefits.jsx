// src/components/Benefits.jsx (The corrected code)

import React from "react";
import { motion } from "framer-motion";
import { RiGlobalLine, RiSecurePaymentLine } from "react-icons/ri";
import { TbSitemap } from "react-icons/tb"; // <-- CORRECTED ICON NAME

export default function Benefits() {
  const cards = [
    {
      icon: <RiGlobalLine size={24} />,
      title: "Global Access",
      text: "Capital pools are open to on-chain participants globally.",
    },
    {
      icon: <RiSecurePaymentLine size={24} />,
      title: "Verified Collateral",
      text: "Surplus Notes + §114 Trust create verifiable backing.",
    },
    {
      icon: <TbSitemap size={24} />, // <-- UPDATED HERE
      title: "Programmable Risk",
      text: "Smart contracts automate claims, payouts and lifecycle.",
    },
  ];

  return (
    <section className="py-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h3 className="text-lg md:text-xl font-bold mb-4">
          Why on-chain reinsurance matters
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <div key={i} className="bg-white/4 p-4 rounded-lg">
              <div className="text-reBlue mb-2">{c.icon}</div>
              <h4 className="font-semibold mb-2">{c.title}</h4>
              <p className="text-sm text-gray-300">{c.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
