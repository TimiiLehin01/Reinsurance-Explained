import React from "react";
import { motion } from "framer-motion";
import { HiOutlineExclamation } from "react-icons/hi";

export default function Problem() {
  return (
    <section className="py-8">
      <div className="card p-4 md:p-8 flex flex-col md:flex-row items-start gap-6">
        <div className="p-3 rounded-md bg-white/5">
          <HiOutlineExclamation className="text-reBlue text-2xl" aria-hidden />
        </div>
        <div>
          <h3 className="text-lg font-bold">Why the old system struggles</h3>
          <p className="text-gray-300 mt-2">
            It works — but it’s slow, opaque, and limited to big institutional
            players. Capital movement is manual, contracts are closed, and
            verification is costly.
          </p>
          <ul className="mt-3 text-sm grid grid-cols-1 md:grid-cols-3 gap-2 text-gray-300">
            <li>• Opaque contracts & slow settlement</li>
            <li>• High barriers to entry for capital</li>
            <li>• Manual reconciliation & operational friction</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
