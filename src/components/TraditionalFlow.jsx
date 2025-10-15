import React from "react";
import { motion } from "framer-motion";

export default function TraditionalFlow() {
  return (
    <section id="traditional" className="py-12">
      <div className="card p-5 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-3">
            Traditional Reinsurance — the basics
          </h2>
          <p className="text-gray-300 mb-4">
            Reinsurance is insurance for insurers — it helps spread large losses
            across capital providers so claims get paid even during big
            disasters.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card title="Policyholders" text="Buy insurance, pay premiums." />
            <Card
              title="Insurers"
              text="Underwrite policies; may cede part of risk upstream."
            />
            <Card
              title="Reinsurers"
              text="Absorb some risk for a premium to protect insurers from catastrophic losses."
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Card({ title, text }) {
  return (
    <div className="bg-white/4 p-4 rounded-lg">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-300">{text}</p>
    </div>
  );
}
