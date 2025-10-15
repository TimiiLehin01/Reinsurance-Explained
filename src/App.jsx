import React from "react";
import Hero from "./components/Hero";
import TraditionalFlow from "./components/TraditionalFlow";
import Problem from "./components/Problem";
import ReinsuranceLayer from "./components/ReinsuranceLayer";
import ReFlow from "./components/ReFlow";
import ReStakeDemo from "./components/ReStakeDemo";
import Benefits from "./components/Benefits";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Hero />
      <main className="max-w-6xl mx-auto container">
        <TraditionalFlow />
        <Problem />
        <ReinsuranceLayer />
        <ReFlow />
        <ReStakeDemo />
        <Benefits />
      </main>
      <Footer />
    </div>
  );
}
