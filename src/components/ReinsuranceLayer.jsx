import React from "react";
import { motion } from "framer-motion";
import { RiBankLine, RiStackLine, RiFileTextLine } from "react-icons/ri";

export default function ReinsuranceLayer() {
  return (
    <section id="reinsurance" className="py-12">
      <div className="card p-5 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-3">
            Where the reinsurance actually happens
          </h2>
          <p className="text-gray-300 mb-4">
            In Re’s architecture, reinsurance is an executed contract that lives
            inside "Risk Pools" (Cells) and is backed by capital from the
            Insurance Capital Layer (ICL) via "Surplus Notes" and regulated
            "§114 Trust" accounts.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            <Feature
              icon={<RiBankLine size={26} />}
              title="Insurance Capital Layer (ICL)"
              text="Where investors deposit capital (stablecoins). This is the pool of funds available to back reinsurance contracts."
            />
            <Feature
              icon={<RiStackLine size={26} />}
              title="Cells & Risk Pools"
              text="Modular cells hold specific reinsurance programs. Each pool isolates risk and defines coverage terms."
            />
            <Feature
              icon={<RiFileTextLine size={26} />}
              title="Surplus Note & §114 Trust"
              text="Capital is lent via a Surplus Note to a licensed reinsurer and held in a §114 Trust — verifiable via oracles to the chain."
            />
          </div>

          <div className="mt-6">
            <ReinsuranceDiagram />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="bg-white/4 p-4 rounded-lg">
      <div className="text-reBlue mb-2">{icon}</div>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-sm text-gray-300">{text}</p>
    </div>
  );
}

function ReinsuranceDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 950 240"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto"
      >
        <rect
          x="20"
          y="30"
          width="240"
          height="80"
          rx="10"
          fill="#051821"
          stroke="#0ea5a4"
        />
        <text x="40" y="75" fill="#dff6f6" fontSize="14">
          Insurance Capital Layer (ICL)
        </text>

        <path d="M260 70 L340 70" stroke="#7df9ff" strokeWidth="2" />
        <polygon points="338,66 346,70 338,74" fill="#7df9ff" />

        <rect
          x="350"
          y="30"
          width="300"
          height="80"
          rx="10"
          fill="#051821"
          stroke="#ffd166"
        />
        <text x="370" y="55" fill="#ffd166" fontSize="13">
          Surplus Note (on-chain record)
        </text>
        <text x="370" y="73" fill="#ffd166" fontSize="12">
          → legal instrument to move capital
        </text>

        <path d="M650 70 L700 70" stroke="#7df9ff" strokeWidth="2" />
        <polygon points="698,66 706,70 698,74" fill="#7df9ff" />

        <rect
          x="710"
          y="20"
          width="220"
          height="60"
          rx="10"
          fill="#051821"
          stroke="#7df9ff"
        />
        <text x="730" y="55" fill="#dff6f6" fontSize="13">
          §114 Trust <br />
          <br /> (off-chain)
        </text>

        <path d="M820 80 L820 120" stroke="#7df9ff" strokeWidth="2" />
        <polygon points="816,116 820,120 824,116" fill="#7df9ff" />

        <rect
          x="550"
          y="120"
          width="380"
          height="80"
          rx="10"
          fill="#03121a"
          stroke="#0ea5a4"
        />
        <text x="570" y="155" fill="#dff6f6" fontSize="14">
          Reinsurance Contract — Risk Pool (Cell)
        </text>
        <text x="570" y="173" fill="#94a3b8" fontSize="12">
          Collateralized reinsurance executed by licensed operator
        </text>

        <path
          d="M570 200 L390 200"
          stroke="#7df9ff"
          strokeWidth="2"
          strokeOpacity="0.7"
        />
        <polygon points="392,196 390,200 392,204" fill="#7df9ff" />
        <text x="410" y="190" fill="#94a3b8" fontSize="12">
          Collateral release / Profit return
        </text>
      </svg>
    </div>
  );
}
